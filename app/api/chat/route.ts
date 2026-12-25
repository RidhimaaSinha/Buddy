import {
  streamText,
  UIMessage,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  createIdGenerator,
} 
from 'ai';

import { groq } from '@ai-sdk/groq';
import { connectDB } from '@/lib/mongodb';
import { saveChat } from '@/lib/chatSave';
import { auth } from '@/lib/auth';
import { ChatModel } from '@/models/Chat';
import { ChatLimit } from '@/lib/rateLimit';
import {UserModel} from '@/models/User';

export async function POST(req: Request) {
  const { messages, id }: { messages: UIMessage[], id: string } = await req.json();

  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return new Response('Unauthorized', { status: 401 });

  await connectDB();
  const chat = await ChatModel.findById(id).lean();
  if (chat && chat.userId !== userId) {
    return new Response('Forbidden', { status: 403 });
  }

  const allowed = await ChatLimit(userId);
  if (!allowed) {
    return new Response('Rate limit exceeded...Please try again later.', { status: 429 });
  }

  const result = streamText({
    model: groq(process.env.GROQ_MODEL!),
    messages: await convertToModelMessages(messages),
    // useful for tracking token usage
    onEnd: async ({ usage }) => {
      await UserModel.findByIdAndUpdate(userId, {
        $inc: {
          inputTokens: usage.inputTokens ?? 0,
          outputTokens: usage.outputTokens ?? 0,
        },
      });
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      originalMessages: messages,
      generateMessageId: createIdGenerator({   
        prefix: 'msg',
        size: 16,
      }),

      // useful for tracking token usage 
      messageMetadata: ({ part }) => {
      if (part.type === 'finish') {
        return {
          inputTokens: part.totalUsage.inputTokens,
          outputTokens: part.totalUsage.outputTokens,
        };
      }
    },
      onEnd: async ({ messages }) => {await saveChat({id, userId, messages}); },
    }),
  });
}
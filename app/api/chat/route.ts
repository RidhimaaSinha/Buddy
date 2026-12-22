import {
  streamText,
  UIMessage,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  createIdGenerator,
} from 'ai';
import { groq } from '@ai-sdk/groq';
// import { connectDB } from '@/lib/mongodb';
import { saveChat } from '@/lib/chatSave';

export async function POST(req: Request) {
  const { messages, id }: { messages: UIMessage[], id: string } = await req.json();

  const result = streamText({
    model: groq(process.env.GROQ_MODEL!),
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      originalMessages: messages,
      generateMessageId: createIdGenerator({   
        prefix: 'msg',
        size: 16,
      }),
      onEnd: async ({ messages }) => {await saveChat({ id, messages }); },
    }),
  });
}
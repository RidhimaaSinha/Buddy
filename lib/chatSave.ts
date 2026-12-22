import type { UIMessage } from 'ai';
import { connectDB } from './mongodb';
import { ChatModel } from '@/models/Chat';

function makeTitle(messages: UIMessage[]) {
  const firstUser = messages.find(m => m.role === 'user');
  const text = firstUser?.parts.find(p => p.type === 'text');
  const raw = text && 'text' in text ? text.text : 'New chat';
  return raw.slice(0, 50);
}

export async function saveChat({
  id,
  userId,
  messages,
}: {
  id: string;
  userId: string;
  messages: UIMessage[];
}) {
  await connectDB();
  await ChatModel.findOneAndUpdate(
    { _id: id, userId },
    { $set: { messages }, $setOnInsert: { title: makeTitle(messages) } },
    { upsert: true }
  );
}
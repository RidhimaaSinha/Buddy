import { connectDB } from './mongodb';
import { RateLimitModel } from '@/models/RateLimit';

const LIMIT = 5; // Maximum number of requests allowed per user per minute
const WINDOW_MS = 60_000; // 1 minute in milliseconds

export async function ChatLimit(userId: string) {
  await connectDB();
  const window = Math.floor(Date.now() / WINDOW_MS);

  const record = await RateLimitModel.findOneAndUpdate(
    { _id: `${userId}:${window}` },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date((window + 1) * WINDOW_MS) },// Set expiration for the next minute
    },
    { upsert: true, returnDocument: 'after' }
  );

  return record.count <= LIMIT; 
}
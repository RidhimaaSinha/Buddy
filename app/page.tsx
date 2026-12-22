import { Suspense } from 'react';
import { io } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { ChatModel } from '@/models/Chat';

async function HomeRedirect(): Promise<null> {
  await io();
  const session = await auth();
  if (!session?.user) redirect('/login');

  await connectDB();
  // Find the latest chat for the logged-in user, sorted by updatedAt in descending order
  const latest = await ChatModel.findOne({ userId: session.user.id })
    .sort({ updatedAt: -1 })
    .lean<{ _id: string }>();

  redirect(`/chat/${latest?._id ?? crypto.randomUUID()}`);
}

export default function Home() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <HomeRedirect />
    </Suspense>
  );
}
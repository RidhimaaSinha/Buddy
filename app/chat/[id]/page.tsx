import { connectDB } from '@/lib/mongodb';
import { io } from 'next/cache';
import { ChatModel } from '@/models/Chat';
import Chat from '@/components/Chat';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import Sidebar from '@/components/Sidebar';
import SidebarShell from '@/components/SidebarShell';
import ChatSkeleton from '@/components/ChatSkeleton';

async function ChatLoader({ params }: { params: Promise<{ id: string }> }) {
  // Wait for the params to resolve and extract the id
  const { id } = await params;
  await io();

  const session = await auth();
  if (!session?.user) redirect('/login');

  await connectDB();
  const chat = await ChatModel.findById(id).lean();

  // Redirect home if this chat belongs to another user
  if (chat && chat.userId !== session.user.id) redirect('/');
  const initialMsgs = chat ? JSON.parse(JSON.stringify(chat.messages)) : [];

  return (
    <div className="flex h-dvh">
      <SidebarShell>
        <Sidebar userId={session.user.id!} activeId={id} />
      </SidebarShell>
      {/* min-w-0 stops long code blocks from stretching the page */}
      <div className="min-w-0 flex-1">
        <Chat key={id} id={id} initialMessages={initialMsgs} />
      </div>
    </div>
  );
}

// Suspense shows a loading state while the chat is fetched from the database
export default function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ChatSkeleton />}>
      <ChatLoader params={params} />
    </Suspense>
  );
}
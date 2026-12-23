import {connectDB} from '@/lib/mongodb';
import { io } from 'next/cache';
import {ChatModel} from '@/models/Chat';
import Chat from '@/components/Chat';
import {Suspense} from 'react';
import {redirect} from 'next/navigation';
import {auth} from '@/lib/auth';
import Sidebar from '@/components/Sidebar';

async function ChatLoader({ params }: { params: Promise<{ id: string }> }) {
    // Wait for the params to resolve and extract the id
  const { id } = await params;
  await io();

  const session = await auth();
  if (!session?.user) redirect('/login');

  await connectDB();
  const chat = await ChatModel.findById(id).lean();

  // If chat exists and the userId of the chat does not match the id of the logged-in user,
  //  redirect to the home page.
  if (chat && chat.userId !== session.user.id) redirect('/');
  const initialMsgs = chat ? JSON.parse(JSON.stringify(chat.messages)) : [];

  return (
  <div className="flex">
    <Sidebar userId={session.user.id!} activeId={id} />
    <div className="flex-1">
      <Chat key={id} id={id} initialMessages={initialMsgs} />
    </div>
  </div>
);
}

//suspense is used to show a loading state while the chat is being fetched from the database. 
// Once the chat is loaded, it will render the Chat component with the initial messages.
export default function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-8">Loading chat...</div>}>
      <ChatLoader params={params} />
    </Suspense>
  );
}


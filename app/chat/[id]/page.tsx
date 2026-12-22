import {connectDB} from '@/lib/mongodb';
import { io } from 'next/cache';
import {ChatModel} from '@/models/Chat';
import Chat from '@/components/Chat';
import {Suspense} from 'react';

async function ChatLoader({ params }: { params: Promise<{ id: string }> }) {
    // Wait for the params to resolve and extract the id
  const { id } = await params;
  await io();
  await connectDB();
  const chat = await ChatModel.findById(id).lean();
  const initialMsgs = chat ? JSON.parse(JSON.stringify(chat.messages)) : [];

  return <Chat id={id} initialMessages={initialMsgs} />;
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


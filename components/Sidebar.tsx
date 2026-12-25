import {  Plus } from 'lucide-react';
import { connectDB } from '@/lib/mongodb';
import { ChatModel } from '@/models/Chat';
import { newChat } from '@/lib/actions';
import { UserModel } from '@/models/User';
import ChatItem from './ChatItem';
import ProfileMenu from './ProfileMenu';

// Groq price in USD per 1M tokens: fill in from your model's pricing
const INPUT_PRICE = 0.33;
const OUTPUT_PRICE = 0.71;

// Sidebar component that displays the user's chat history and profile menu
export default async function Sidebar({ userId, activeId }: {
  userId: string;
  activeId: string;
}) {
  await connectDB();

  // Fetch the user's chat history and token usage
  const user = await UserModel.findById(userId).lean<{
    email: string;
    inputTokens?: number;
    outputTokens?: number;
  }>();
  const input = user?.inputTokens ?? 0;
  const output = user?.outputTokens ?? 0;
  // Calculate the total cost based on token usage and model pricing by 
  // dividing by 1,000,000 to convert to millions of tokens
  const cost = (input * INPUT_PRICE + output * OUTPUT_PRICE) / 1_000_000;

  const chats = await ChatModel.find({ userId })
    .select('title')
    .sort({ updatedAt: -1 })
    .lean<{ _id: string; title: string }[]>();

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3 mt-1 lg:mt-6">
      <form action={newChat} data-close-drawer="true">
        <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl 
        border border-line py-2  hover:border-accent">
          <Plus size={16} /> New chat
        </button>
      </form>

      <nav aria-label="Chat history" className="mt-3 flex-1 space-y-1 overflow-y-auto">
        <p className="px-2 py-1 text-sm text-muted border-b border-line mb-3"> Chats</p>

        {chats.length === 0 && <p className="p-2 text-sm text-muted">No chats yet.</p>}
        {chats.map(chat => (
          <ChatItem
            key={chat._id}
            id={chat._id}
            title={chat.title}
            active={chat._id === activeId}
          />
        ))}
        <ProfileMenu email={user?.email ?? ''} input={input} output={output} cost={cost} />

      </nav>
    </div>
  );
}
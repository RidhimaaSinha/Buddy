import { Plus } from 'lucide-react';
import { connectDB } from '@/lib/mongodb';
import { ChatModel } from '@/models/Chat';
import { newChat } from '@/lib/actions';
import ChatItem from './ChatItem';

export default async function Sidebar({ userId, activeId }: {
  userId: string;
  activeId: string;
}) {
  await connectDB();
  const chats = await ChatModel.find({ userId })
    .select('title')
    .sort({ updatedAt: -1 })
    .lean<{ _id: string; title: string }[]>();

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3">
      <form action={newChat} data-close-drawer="true">
        <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl 
        border border-line py-2  hover:border-accent">
          <Plus size={16} /> New chat
        </button>
      </form>

      <nav aria-label="Chat history" className="mt-3 flex-1 space-y-1 overflow-y-auto">
        {chats.length === 0 && <p className="p-2 text-sm text-muted">No chats yet.</p>}
        {chats.map(chat => (
          <ChatItem
            key={chat._id}
            id={chat._id}
            title={chat.title}
            active={chat._id === activeId}
          />
        ))}
      </nav>
    </div>
  );
}
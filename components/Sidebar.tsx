
import Link from 'next/link';
import {connectDB} from '@/lib/mongodb';
import {ChatModel} from '@/models/Chat';
import {newChat} from '@/lib/actions';
import ChatItem from './ChatItem';

export default async function Sidebar({ userId, activeId}: {
    userId: string;
    activeId: string;
}) {
    await connectDB();
    const chats = await ChatModel.find({userId}). select('title')
        .sort({updatedAt: -1})
        .lean<{_id: string; title: string}[]>();

    return(
        <aside className="w-64 shrink-0 h-screen sticky top-0 overflow-y-auto border-r p-3">
            <form action={newChat}>
                <button className="w-full border rounded p-2 mb-3">+ New chat</button>
            </form>

            {chats.map((chat) => (
                <ChatItem
                    key={chat._id}
                    id={chat._id}
                    title={chat.title}
                    active={chat._id === activeId}
                />
            ))}
        </aside>
    )
}
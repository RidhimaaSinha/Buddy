//'use client'     --> dont use because we are using server actions in this component, 
// so it should be a server component
import Link from 'next/link';
import {connectDB} from '@/lib/mongodb';
import {ChatModel} from '@/models/Chat';
import {newChat} from '@/lib/actions';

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
                <Link key={chat._id} href={`/chat/${chat._id}`} 
                className= {`block truncate rounded p-2 ${chat._id === activeId ? 'bg-zinc-500/20' : ''}`}
                >
                    {chat.title}
                </Link>
            ))}
        </aside>
    )
}
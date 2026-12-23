'use client';
import Link from 'next/link';
import { renameChat, deleteChat } from '@/lib/actions';

export default function ChatItem({ id, title, active}: {
    id: string;
    title: string;
    active: boolean;
}) {
    return (
    <div className={`flex gap-2 rounded p-2 ${active ? 'bg-zinc-500/20' : ''}`}>
      <Link href={`/chat/${id}`} className="flex-1 truncate">
        {title}
      </Link>
      <button
        title="Rename"
        onClick={() => {
          const name = prompt('Enter new title', title);
          if (name) renameChat(id, name);
        }}
      > ✏️
      </button>
      <button
        title="Delete"
        onClick={() => {
          if (confirm('Are you sure you want to delete this chat?')) deleteChat(id, active);
        }}
      >
        🗑️
      </button>
    </div>
    )
}
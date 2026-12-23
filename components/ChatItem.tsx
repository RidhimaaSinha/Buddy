'use client';

import { Check, Pencil, Trash2, X } from 'lucide-react';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { renameChat, deleteChat } from '@/lib/actions';

const iconButton =
  'cursor-pointer rounded-md p-1.5 text-muted hover:bg-line hover:text-foreground disabled:opacity-50';

export default function ChatItem({ id, title, active }: {
  id: string;
  title: string;
  active: boolean;
}) {
  const [mode, setMode] = useState<'view' | 'rename' | 'delete'>('view');
  const [pending, startTransition] = useTransition();
  const row = `group flex items-center gap-1 rounded-lg px-2 py-1 ${active ? 'bg-card' : 'hover:bg-card'}`;

  // Inline rename instead of the browser prompt()
  if (mode === 'rename') {
    return (
      <form
        className={row}
        onSubmit={e => {
          e.preventDefault();
          const name = String(new FormData(e.currentTarget).get('title')).trim();
          if (!name || name === title) return setMode('view');
          startTransition(async () => {
            await renameChat(id, name);
            setMode('view');
          });
        }}
        onKeyDown={e => e.key === 'Escape' && setMode('view')}
      >
        <input
          name="title"
          defaultValue={title}
          autoFocus
          aria-label="Chat title"
          className="min-w-0 flex-1 rounded border border-line bg-background px-2 py-1 text-sm"
        />
        <button disabled={pending} aria-label="Save title" className={iconButton}>
          <Check size={15} />
        </button>
        <button type="button" onClick={() => setMode('view')} aria-label="Cancel" className={iconButton}>
          <X size={15} />
        </button>
      </form>
    );
  }

  // Inline delete confirmation instead of the browser confirm()
  if (mode === 'delete') {
    return (
      <div className={row}>
        <span className="flex-1 py-1 text-sm text-danger">Delete this chat?</span>
        <button
          disabled={pending}
          onClick={() => startTransition(async () => { await deleteChat(id, active); })}
          aria-label="Confirm delete"
          className={iconButton}
        >
          <Check size={15} />
        </button>
        <button onClick={() => setMode('view')} aria-label="Cancel" className={iconButton}>
          <X size={15} />
        </button>
      </div>
    );
  }

  return (
    <div className={row}>
      <Link href={`/chat/${id}`} className="min-w-0 flex-1 truncate py-1 text-sm">
        {title}
      </Link>
      {/* Always visible on touch screens, shown on hover or focus on desktop */}
      <div className="flex md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
        <button onClick={() => setMode('rename')} aria-label="Rename chat" title="Rename" className={iconButton}>
          <Pencil size={15} />
        </button>
        <button onClick={() => setMode('delete')} aria-label="Delete chat" title="Delete" className={iconButton}>
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
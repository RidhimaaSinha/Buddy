'use client';

import { Menu, X } from 'lucide-react';
import { useState } from 'react';

// Slide-in drawer on mobile, always visible on desktop
export default function SidebarShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open chats"
        aria-expanded={open}
        className="fixed left-3 top-3 z-10 rounded-lg p-2 text-muted hover:bg-card md:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Dark backdrop: tap to close */}
      {open && (
        <div onClick={() => setOpen(false)} className="fixed inset-0 z-20 bg-black/60 md:hidden" />
      )}

      <aside
        // Close the drawer after picking a chat or starting a new one
        onClick={e => {
          if ((e.target as HTMLElement).closest('a')) setOpen(false);
        }}
        onSubmit={e => {
          if ((e.target as HTMLFormElement).dataset.closeDrawer) setOpen(false);
        }}
        className={`fixed inset-y-0 left-0 z-30 flex w-72 shrink-0 flex-col border-r border-line bg-background transition-[translate,visibility] 
          md:visible md:static md:w-64  md:bg-transparent md:translate-x-0 ${
          open ? 'translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close chats"
          className="m-2 self-end rounded-lg p-2 text-muted hover:bg-card md:hidden"
        >
          <X size={20} />
        </button>
        {children}
      </aside>
    </>
  );
}
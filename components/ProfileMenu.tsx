'use client';

import { CircleUserRound, X } from 'lucide-react';
import { useRef } from 'react';

export default function ProfileMenu({ email, input, output, cost }: {
  email: string;
  input: number;
  output: number;
  cost: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const stats = [
    { label: 'Input tokens', value: input.toLocaleString('en-US') },
    { label: 'Output tokens', value: output.toLocaleString('en-US') },
    { label: 'Estimated cost', value: `$${cost.toFixed(4)}` },
  ];

  return (
    <div className="mt-2 bottom-0 fixed pt-2">
      <button
        onClick={() => dialogRef.current?.showModal()}
        aria-label="Open profile"
        className="cursor-pointer rounded-lg p-2 text-muted hover:bg-card hover:text-foreground"
      >
        <CircleUserRound size={28} />
      </button>

      {/* showModal() puts the dialog above everything, and Escape closes it */}
      <dialog
        ref={dialogRef}
        aria-label="Profile"
        // A click on the dialog element itself means the backdrop was clicked
        onClick={e => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto h-[80dvh] max-h-none w-[80vw] max-w-none rounded-2xl border 
        border-line bg-card p-0 text-foreground backdrop:bg-black/80"
      >
        {/* This wrapper fills the dialog, so clicks inside never close it */}
        <div className="flex h-full flex-col overflow-y-auto p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-display text-2xl text-accent font-bold">Profile</h2>
              <p className="break-all text-muted">{email}</p>
            </div>
            <button
              onClick={() => dialogRef.current?.close()}
              aria-label="Close profile"
              className="cursor-pointer rounded-lg p-2 text-muted hover:bg-line hover:text-foreground"
            >
              <X size={22} />
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {stats.map(s => (
              <div key={s.label} className="rounded-xl border border-line
              bg-background p-5">
                <p className="text-sm text-accent">{s.label}</p>
                <p className="font-display mt-1 text-3xl font-bold">{s.value}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm text-muted">
            Cost is an estimate based on Groq list prices.
          </p>
        </div>
      </dialog>
    </div>
  );
}
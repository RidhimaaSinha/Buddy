'use client';
import { useActionState } from 'react';

const inputClass =
  'rounded-xl border border-line bg-card px-4 py-3 placeholder:text-muted focus:border-accent';

export default function AuthForm({ title, action }: {
  title: string;
  action: (error: string, formData: FormData) => Promise<string>;
}) {
  const [error, formAction, pending] = useActionState(action, '');

  return (
    <form action={formAction} className="flex w-full max-w-sm flex-col gap-3">
      <h1 className="font-display mb-2 text-3xl font-bold">{title}</h1>

      <input name="email" type="email" placeholder="Email" aria-label="Email"
        autoComplete="email" required className={inputClass} />

      <input name="password" type="password" placeholder="Password" aria-label="Password"
        required className={inputClass} />
      <button
        disabled={pending}
        className="mt-2 cursor-pointer rounded-xl bg-accent py-3 font-semibold 
        text-background transition hover:brightness-110 disabled:cursor-wait 
        disabled:opacity-60"
      >
        {pending ? 'Please wait...' : title}
      </button>
      <p role="alert" className="min-h-6 text-sm text-danger">{error}</p>
    </form>
  );
}
'use client';
import { useActionState } from 'react';

export default function AuthForm({ title, action}: {
  title: string;
  action: (error: string, formData: FormData) => Promise<string>;
}) {
  const [error, formAction, pending] = useActionState(action, '');

  return (
    <form action={formAction} className="flex flex-col gap-3 max-w-sm mx-auto py-24 px-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <input name="email" type="email" placeholder="Email" required 
      className="border rounded p-2" />
      <input name="password" type="password" placeholder="Password" required 
      className="border rounded p-2" />
      <button disabled={pending} className="border rounded p-2">
        {pending ? 'Processing...' : title}
      </button>
      <p className="text-red-500">{error}</p>
    </form>
  );
}
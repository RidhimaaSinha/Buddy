'use client';

import { useChat } from '@ai-sdk/react';
import type { UIMessage } from 'ai';
import { useState } from 'react';
import { logout } from '@/lib/actions';
import {useRouter} from 'next/navigation';


export default function Chat({ id, initialMessages }: {
  id: string;
  initialMessages: UIMessage[];
}) {
  const [input, setInput] = useState('');

  const router = useRouter(); // Get the router instance for navigation
  const { messages, sendMessage, regenerate, status , error} = useChat({
    id,
    messages: initialMessages,
    onFinish: () => router.refresh(), // Refresh the page after sending a message to 
    // update the chat list in the sidebar
  });

  return (
    <div className="flex flex-col w-full max-w-xl py-32 mx-auto px-16 stretch relative">
      
        <form action={logout} className="fixed top-4 right-4">
          <button className="border rounded px-3 py-1">Logout</button>
        </form>

      {messages.map((message, index) => (
        <div key={message.id || `msg-${index}`} className="whitespace-pre-wrap mb-4 ">
          {message.role === 'user' ? 'You: ' : 'AI: '}
          {message.parts.map((part, i) => {
            switch (part.type) {
            case 'text':
                return <div className="text-gray-100 bg-transparent-2 p-2 rounded" 
                key={`${message.id}-${i}`}>{part.text}</div>;

            case 'file':
                return (
                  <img
                    key={`${message.id}-${i}`}
                    src={part.url}
                    alt="Generated image"
                    className="my-4 rounded-lg shadow-md"
                  />
                );
            }
          })}
        </div>
      ))}

      {error && <p className="text-red-500 mb-2">{error.message}</p>}

      {/* Show the "Regenerate" button only if there are messages and the status is either 'ready' or 'error'. */}
    {messages.length > 0 && (status === 'ready' || status === 'error') && (
      <button
        onClick={() => regenerate()} className="self-start border rounded px-3 py-1">
        ↻ Regenerate
      </button>
    )}

      <form
        onSubmit={e => { e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput('');
        }}
      >
        <input className=" mx-auto mx-24 bottom-0 w-full max-w-md p-2 my-8 border border-zinc-300
         rounded shadow-xl text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-800"
          value={input}
          placeholder="Say something..."
          onChange={e => setInput(e.currentTarget.value)}
        />
      </form>
    </div>
  );
}
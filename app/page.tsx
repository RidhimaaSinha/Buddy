'use client';

import { useChat } from '@ai-sdk/react';
import { UIMessage } from 'ai';
import { useState } from 'react';

export default function Chat( { id, initialMessages,}: {
  id: string;
  initialMessages: UIMessage[];
}) {
  const [input, setInput] = useState('');
  const { messages, sendMessage } = useChat({
    id,
    messages: initialMessages,
  });

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {messages.map(message => (
        <div key={message.id} className="whitespace-pre-wrap mb-4">
          {message.role === 'user' ? 'User: ' : 'AI: '}
          {message.parts.map((part, i) => {
            switch (part.type) {
              case 'text':
                return <div key={`${message.id}-${i}`}>{part.text}</div>;
            }
          })}
        </div>
      ))}

      <form
        onSubmit={e => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput('');
        }}
      >
        <input
          className="fixed bottom-0 w-full max-w-md p-2 mb-8 border border-zinc-300 rounded 
          shadow-xl text-gray-500 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-blue-500"
          value={input}
          placeholder="Say something..."
          onChange={e => setInput(e.currentTarget.value)}
        />
      </form>
    </div>
  );
}
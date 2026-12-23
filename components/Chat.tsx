'use client';

import { useChat } from '@ai-sdk/react';
import { ArrowUp, Check, Copy, LogOut, RotateCcw, Square } from 'lucide-react';
import type { UIMessage } from 'ai';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { logout } from '@/lib/actions';

const suggestions = [
  'Explain closures with an example',
  'Quiz me on MongoDB indexes',
  'What is RAG, in simple words?',
];

// Styles for Markdown elements (Tailwind removes the browser defaults)
const markdownClass = [
  'leading-relaxed break-words',
  '[&_p]:mb-3 [&_h1]:text-xl [&_h2]:text-lg [&_h1,&_h2,&_h3]:font-display [&_h1,&_h2,&_h3]:font-bold [&_h1,&_h2,&_h3]:mb-2',
  '[&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5',
  '[&_a]:text-accent [&_a]:underline',
  '[&_code]:rounded [&_code]:bg-card [&_code]:px-1 [&_code]:font-mono [&_code]:text-sm',
  '[&_pre]:mb-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-line [&_pre]:bg-card [&_pre]:p-4',
  '[&_table]:mb-3 [&_table]:block [&_table]:overflow-x-auto [&_th,&_td]:border [&_th,&_td]:border-line [&_th,&_td]:px-3 [&_th,&_td]:py-1',
].join(' ');

// Blinking cursor after the last line while streaming
const cursorClass =
  "[&>:last-child]:after:content-['▍'] [&>:last-child]:after:text-accent motion-safe:[&>:last-child]:after:animate-blink";

const smallButton =
  'cursor-pointer rounded-lg px-2 py-1 text-sm text-muted hover:bg-card hover:text-foreground';

export default function Chat({ id, initialMessages }: {
  id: string;
  initialMessages: UIMessage[];
}) {
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true); // false once the user scrolls up

  const { messages, sendMessage, regenerate, stop, status, error } = useChat({
    id,
    messages: initialMessages,
    onFinish: () => router.refresh(), // update the sidebar list
  });

  const busy = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [messages, status]);

  function send(text: string) {
    if (!text.trim() || busy) return;
    stickToBottom.current = true;
    sendMessage({ text });
    setInput('');
  }

  async function copy(message: UIMessage) {
    const text = message.parts
      .map(part => (part.type === 'text' ? part.text : ''))
      .join('');
    await navigator.clipboard.writeText(text);
    setCopiedId(message.id);
  }

  return (
    <div className="flex h-dvh min-w-0 flex-1 flex-col">
      <header className="flex justify-end border-b border-line px-4 py-3">
        <form action={logout}>
          <button className={`${smallButton} flex items-center gap-2`}>
            <LogOut size={15} /> Log out
          </button>
        </form>
      </header>

      <div
        ref={scrollRef}
        onScroll={e => {
          const el = e.currentTarget;
          stickToBottom.current =
            el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
        className="flex-1 overflow-y-auto px-4"
      >
        <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col gap-6 py-6">
          {messages.length === 0 && (
            <div className="my-auto text-center">
              <h1 className="font-display text-3xl font-bold">
                What do you want to learn today?
              </h1>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {suggestions.map(s => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm text-muted hover:border-accent hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => {
            const isUser = message.role === 'user';
            const streamingThis =
              status === 'streaming' && !isUser && index === messages.length - 1;

            return (
              <div
                key={message.id || `msg-${index}`}
                className={isUser ? 'ml-auto max-w-[80%]' : 'w-full'}
              >
                {message.parts.map((part, i) => {
                  const key = `${message.id}-${i}`;

                  if (part.type === 'text') {
                    return isUser ? (
                      <p key={key} className="whitespace-pre-wrap break-words rounded-2xl rounded-br-sm bg-line px-4 py-2">
                        {part.text}
                      </p>
                    ) : (
                      <div key={key} className={`${markdownClass} ${streamingThis ? cursorClass : ''}`}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{part.text}</ReactMarkdown>
                      </div>
                    );
                  }

                  if (part.type === 'file') {
                    return (
                      <img key={key} src={part.url} alt="Attached file" className="my-4 rounded-lg" />
                    );
                  }

                  return null;
                })}

                {!isUser && !streamingThis && (
                  <button
                    onClick={() => copy(message)}
                    aria-label={copiedId === message.id ? 'Copied' : 'Copy reply'}
                    title="Copy"
                    className={smallButton}
                  >
                    {copiedId === message.id ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                )}
              </div>
            );
          })}

          {status === 'submitted' && (
            <p role="status" className="text-muted motion-safe:animate-pulse">Thinking...</p>
          )}

          {error && <p role="alert" className="text-danger">{error.message}</p>}

          {messages.length > 0 && (status === 'ready' || status === 'error') && (
            <button onClick={() => regenerate()} className={`${smallButton} flex items-center gap-2 self-start`}>
              <RotateCcw size={15} /> Regenerate
            </button>
          )}
        </div>
      </div>

      <form
        onSubmit={e => {
          e.preventDefault();
          send(input);
        }}
        className="px-4 pb-4"
      >
        <div className="mx-auto flex w-full max-w-2xl items-end gap-2 rounded-2xl border border-line bg-card p-2 focus-within:border-accent">
          <textarea
            value={input}
            rows={1}
            placeholder="Say something..."
            aria-label="Message"
            onChange={e => setInput(e.currentTarget.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(input);
              }
            }}
            className="field-sizing-content max-h-40 flex-1 resize-none bg-transparent px-2 py-2 outline-none placeholder:text-muted"
          />
          {/* Separate keys, so clicking Stop cannot turn into a form submit */}
          {busy ? (
            <button key="stop" type="button" onClick={() => stop()} aria-label="Stop"
              className="cursor-pointer rounded-xl border border-line p-2.5">
              <Square size={18} fill="currentColor" />
            </button>
          ) : (
            <button key="send" type="submit" disabled={!input.trim()} aria-label="Send"
              className="cursor-pointer rounded-xl bg-accent p-2.5 text-background disabled:cursor-default disabled:opacity-40">
              <ArrowUp size={18} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
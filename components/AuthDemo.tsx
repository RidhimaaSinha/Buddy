'use client';

import { useEffect, useState } from 'react';

// Fake sample data
const samples = [
  {
    q: 'Explain closures simply.',
    a: 'A closure is a function that remembers the variables around it, even after the outer function has finished.',
  },
  {
    q: 'Why use an index in MongoDB?',
    a: 'An index lets MongoDB jump to matching documents instead of scanning the whole collection.',
  },
  {
    q: 'What is streaming in AI chat?',
    a: 'The reply arrives in small pieces, so you can start reading before the model has finished writing.',
  },
];

export default function AuthDemo() {
  const [index, setIndex] = useState(0); // which sample
  const [count, setCount] = useState(0); // how many letters shown

  const { q, a } = samples[index];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (count < a.length) {
      timer = setTimeout(
        () => setCount(reduced ? a.length : count + 1),
        reduced ? 0 : 30
      );
    } else if (!reduced) {
      // thoda ruk ke agla sawaal
      timer = setTimeout(() => {
        setIndex((index + 1) % samples.length);
        setCount(0);
      }, 2500);
    }

    return () => clearTimeout(timer);
  }, [count, index, a]);

  return (
    <div
      aria-hidden="true"
      className="min-h-52 w-full max-w-md rounded-2xl border border-line bg-card p-5"
    >
      <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-line px-4 py-2 text-sm">
        {q}
      </p>
      <p className="mt-4 leading-relaxed">
        {a.slice(0, count)}
        <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent motion-safe:animate-blink" />
      </p>
    </div>
  );
}
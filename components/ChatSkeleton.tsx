// Placeholder shaped like the real chat screen, shown while data loads
export default function ChatSkeleton() {
  const bar = 'rounded-lg bg-card';

  return (
    <div role="status" aria-label="Loading chat" className="flex h-dvh motion-safe:animate-pulse">
      {/* Sidebar placeholder, desktop only */}
      <div className="hidden w-64 shrink-0 space-y-3 border-r border-line p-3 md:block">
        <div className={`${bar} h-10`} />
        <div className={`${bar} h-7`} />
        <div className={`${bar} h-7`} />
        <div className={`${bar} h-7`} />
      </div>

      {/* Messages and input placeholder */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mx-auto w-full max-w-2xl flex-1 space-y-4 pt-16">
          <div className={`${bar} ml-auto h-10 w-1/2`} />
          <div className={`${bar} h-4 w-full`} />
          <div className={`${bar} h-4 w-5/6`} />
          <div className={`${bar} h-4 w-2/3`} />
        </div>
        <div className={`${bar} mx-auto h-14 w-full max-w-2xl`} />
      </div>
    </div>
  );
}
import Snowfall from '@/components/Snowfall';
import AuthDemo from '@/components/AuthDemo';

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="grid min-h-dvh content-center lg:grid-cols-2 lg:content-stretch">
      <Snowfall />

      {/* Form: for mobile on top and for desktop on right */}
      <section className="flex flex-col items-center justify-center gap-4 px-6 py-10 lg:order-2">
        {children}
      </section>

      {/* Landing page section */}
      <section className="flex flex-col items-center justify-center gap-8 px-6 py-10 lg:border-r lg:border-line">
        <div className="w-full max-w-md">
          <h2 className="font-display text-4xl text-accent font-bold leading-tight lg:text-5xl">
            Ask anything. Watch the answer take shape.
          </h2>
          <p className="mt-4 text-muted italic">
            Your chats are saved, so you can pick up where you left off.
          </p>
        </div>
        <AuthDemo />
      </section>
    </main>
  );
}
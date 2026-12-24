// CSS-only snowfall. Values come from the index (no Math.random),
// so the server and browser render exactly the same flakes.
const flakes = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37) % 100, // horizontal position in %
  size: 2 + (i % 4), // 2px to 5px
  duration: 8 + ((i * 7) % 9), // 8s to 16s
  delay: -((i * 13) % 17), // negative: snow is already falling on load
  opacity: 0.3 + (i % 5) * 0.1,
}));

export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden"
    >
      <style>{`
        @keyframes snow {
          from { transform: translate(0, -10px); }
          to { transform: translate(30px, 100vh); }
        }
      `}</style>

      {flakes.map((f, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-full bg-foreground"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animation: `snow ${f.duration}s linear ${f.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
import tooth from '@/assets/tooth.png';

// Tailwind needs full class names, so each tooth lists its own position, size and animation.
const teeth = [
  { id: 'a', className: 'left-4 h-9 motion-safe:animate-rise-a' },
  { id: 'b', className: 'left-1/5 h-14 motion-safe:animate-rise-b' },
  { id: 'c', className: 'left-2/5 h-8 motion-safe:animate-rise-c' },
  { id: 'd', className: 'left-3/5 h-12 motion-safe:animate-rise-a' },
  { id: 'e', className: 'left-4/5 h-9 motion-safe:animate-rise-b' },
  { id: 'f', className: 'right-4 h-14 motion-safe:animate-rise-c' },
];

/** Decorative, slow background for the hero: drifting colour blobs, a pulsing ring, rising logo teeth. */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 left-1/4 size-96 rounded-full bg-highlight/15 blur-3xl motion-safe:animate-drift" />
      <div className="absolute top-1/3 -right-24 size-80 rounded-full bg-highlight/20 blur-3xl motion-safe:animate-drift-b" />
      <div className="absolute -bottom-24 left-0 size-96 rounded-full bg-highlight/10 blur-3xl motion-safe:animate-drift-c" />
      <div className="absolute top-1/2 left-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-highlight/25 motion-safe:animate-ring" />
      {teeth.map(({ id, className }) => (
        // The wrapper is animated (the animation drives its opacity); the image stays faint.
        <span key={id} className={`absolute bottom-0 ${className}`}>
          <img src={tooth} alt="" className="h-full w-auto opacity-20" />
        </span>
      ))}
    </div>
  );
}

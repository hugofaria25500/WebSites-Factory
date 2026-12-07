import { PlusIcon } from 'lucide-react';

// Tailwind needs full class names, so each cross lists its own position, size and animation.
const crosses = [
  { id: 'a', className: 'left-4 size-6 motion-safe:animate-rise-a' },
  { id: 'b', className: 'left-1/5 size-10 motion-safe:animate-rise-b' },
  { id: 'c', className: 'left-2/5 size-5 motion-safe:animate-rise-c' },
  { id: 'd', className: 'left-3/5 size-8 motion-safe:animate-rise-a' },
  { id: 'e', className: 'left-4/5 size-6 motion-safe:animate-rise-b' },
  { id: 'f', className: 'right-4 size-10 motion-safe:animate-rise-c' },
];

/** Decorative, slow background for the hero: drifting colour blobs, a pulsing ring, rising crosses. */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 left-1/4 size-96 rounded-full bg-primary/20 blur-3xl motion-safe:animate-drift" />
      <div className="absolute top-1/3 -right-24 size-80 rounded-full bg-highlight/20 blur-3xl motion-safe:animate-drift-b" />
      <div className="absolute -bottom-24 left-0 size-96 rounded-full bg-primary/10 blur-3xl motion-safe:animate-drift-c" />
      <div className="absolute top-1/2 left-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20 motion-safe:animate-ring" />
      {crosses.map(({ id, className }) => (
        <PlusIcon key={id} className={`absolute bottom-0 text-primary/25 ${className}`} />
      ))}
    </div>
  );
}

import { BabyIcon, GemIcon, SmilePlusIcon, SparklesIcon } from 'lucide-react';
import mark from '@/assets/mark.png';

// Each satellite sits on one side of the rotating ring and spins back, so its icon stays upright.
const satellites = [
  { icon: SparklesIcon, position: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { icon: GemIcon, position: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2' },
  { icon: SmilePlusIcon, position: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
  { icon: BabyIcon, position: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2' },
];

/** Decorative animation used where a photo would go: the clinic's symbol with services in orbit. */
export function SmileOrbit({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="relative mx-auto aspect-square w-full max-w-sm">
      <span className="absolute inset-0 rounded-full bg-accent" />
      <span className="absolute inset-8 rounded-full border border-highlight/50 motion-safe:animate-ring" />
      <span className="absolute inset-16 rounded-full bg-card shadow-xl" />
      <img
        src={mark}
        alt=""
        width={394}
        height={278}
        className="absolute inset-0 m-auto h-auto w-2/5 motion-safe:animate-beat"
      />
      <div className="absolute inset-6 rounded-full border border-dashed border-highlight motion-safe:animate-orbit">
        {satellites.map(({ icon: Icon, position }) => (
          <span key={position} className={`absolute ${position}`}>
            <span className="flex size-14 items-center justify-center rounded-full border bg-card text-primary shadow-lg motion-safe:animate-orbit-back">
              <Icon className="size-6" aria-hidden />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

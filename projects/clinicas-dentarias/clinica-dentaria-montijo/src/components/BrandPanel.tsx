import { AnchorIcon, MoveHorizontalIcon, SparklesIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import strokes from '@/assets/strokes.png';

// Tailwind needs full class names, so each label lists its own position and animation.
const highlights = [
  { id: 'implantology', icon: AnchorIcon, className: 'top-8 -left-2 motion-safe:animate-float' },
  {
    id: 'orthodontics',
    icon: MoveHorizontalIcon,
    className: 'top-1/2 -right-2 motion-safe:animate-float-slow',
  },
  {
    id: 'aestheticDentistry',
    icon: SparklesIcon,
    className: 'bottom-8 left-4 motion-safe:animate-float',
  },
] as const;

/**
 * Used where a photo would go: the clinic's symbol on a black panel, framed like the photos of
 * the other sites, with three of its areas floating around it.
 */
export function BrandPanel({ label }: { label: string }) {
  const { t } = useTranslation('services');
  return (
    <div className="relative mx-auto w-full max-w-md px-3">
      <span aria-hidden className="absolute inset-x-1 -inset-y-2 rotate-3 rounded-3xl bg-accent" />
      <div
        role="img"
        aria-label={label}
        className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-primary shadow-xl"
      >
        <span className="absolute -top-20 -right-20 size-72 rounded-full bg-highlight/25 blur-3xl motion-safe:animate-drift" />
        <span className="absolute inset-10 rounded-full border border-highlight/20" />
        <span className="absolute inset-20 rounded-full border border-highlight/30" />
        <img src={strokes} alt="" width={745} height={1034} className="relative h-2/5 w-auto" />
      </div>
      <ul className="contents">
        {highlights.map(({ id, icon: Icon, className }) => (
          <li
            key={id}
            className={`absolute flex items-center gap-2 rounded-full border bg-card py-2 pr-4 pl-3 text-sm font-medium shadow-lg ${className}`}
          >
            <Icon className="size-4 text-primary" aria-hidden />
            {t(`items.${id}.title`)}
          </li>
        ))}
      </ul>
    </div>
  );
}

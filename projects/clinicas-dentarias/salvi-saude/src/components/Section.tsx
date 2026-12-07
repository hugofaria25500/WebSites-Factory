import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { cn } from '@/lib/utils';

type SectionProps = {
  /** Anchor id, also links the heading to the section for screen readers. */
  id: string;
  title?: string;
  subtitle?: string;
  /** Tinted background to separate consecutive sections. */
  isTinted?: boolean;
  children: ReactNode;
};

/** A full-width page section with a centered container and an optional heading. */
export function Section({ id, title, subtitle, isTinted = false, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn('py-16 md:py-24', isTinted && 'bg-accent')}
    >
      <Reveal className="mx-auto max-w-6xl space-y-10 px-4 md:px-6">
        {title && (
          <header className="mx-auto max-w-2xl space-y-3 text-center">
            <h2 id={headingId} className="text-3xl font-semibold tracking-tight md:text-4xl">
              {title}
            </h2>
            {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
          </header>
        )}
        {children}
      </Reveal>
    </section>
  );
}

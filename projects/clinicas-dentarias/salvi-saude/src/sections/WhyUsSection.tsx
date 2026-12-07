import { CalendarCheckIcon, HeartHandshakeIcon, LayoutGridIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { cn } from '@/lib/utils';

const reasons = [
  { id: 'first', icon: LayoutGridIcon, delay: '' },
  { id: 'second', icon: HeartHandshakeIcon, delay: 'motion-safe:delay-150' },
  { id: 'third', icon: CalendarCheckIcon, delay: 'motion-safe:delay-300' },
] as const;

/** Numbered reasons to choose the clinic. Facts only: the text comes from the brief. */
export function WhyUsSection() {
  const { t } = useTranslation('home');
  return (
    <Section id="why-us" title={t('why.title')} subtitle={t('why.subtitle')} isTinted>
      <ol className="grid gap-6 md:grid-cols-3">
        {reasons.map(({ id, icon: Icon, delay }, index) => (
          <li key={id}>
            <Reveal className={cn('h-full', delay)}>
              <article className="group relative h-full overflow-hidden rounded-2xl border bg-card p-8 transition-all duration-300 hover:border-primary hover:shadow-xl motion-safe:hover:-translate-y-2">
                <span
                  aria-hidden
                  className="absolute top-2 right-4 text-7xl font-semibold text-accent tabular-nums transition-colors duration-300 group-hover:text-primary/10"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="relative flex size-14 items-center justify-center rounded-xl bg-accent text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6">
                  <Icon className="size-7" aria-hidden />
                </span>
                <h3 className="relative mt-6 text-xl font-medium">{t(`why.items.${id}.title`)}</h3>
                <p className="relative mt-3 text-base text-muted-foreground">
                  {t(`why.items.${id}.text`)}
                </p>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full"
                />
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

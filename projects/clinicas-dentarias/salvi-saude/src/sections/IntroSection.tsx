import { ArrowRightIcon, QuoteIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import entrance from '@/assets/clinic-entrance.webp';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';

/** A short, human introduction with a photo: gives the home page real text for search engines. */
export function IntroSection() {
  const { t } = useTranslation('home');
  return (
    <section aria-labelledby="intro-title" className="py-16 md:py-24">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:px-6 lg:gap-20">
        <div className="relative">
          <span
            aria-hidden
            className="absolute -inset-4 rounded-3xl bg-accent motion-safe:rotate-2"
          />
          <img
            src={entrance}
            alt={t('intro.imageAlt')}
            width={480}
            height={385}
            loading="lazy"
            className="relative w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
        <div className="space-y-6">
          <span className="flex size-14 items-center justify-center rounded-xl border bg-card text-primary shadow-sm">
            <QuoteIcon className="size-7" aria-hidden />
          </span>
          <h2
            id="intro-title"
            className="text-3xl font-semibold tracking-tight text-balance md:text-4xl"
          >
            {t('intro.title')}
          </h2>
          <p className="text-lg text-muted-foreground">{t('intro.text')}</p>
          <Button asChild size="lg">
            <Link to={pathOf('services')}>
              {t('intro.cta')}
              <ArrowRightIcon aria-hidden />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

import { ArrowRightIcon, QuoteIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import logo from '@/assets/logo.png';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';

/** A short, human introduction with an illustration: gives the home page real text for search engines. */
export function IntroSection() {
  const { t } = useTranslation('home');
  return (
    <section aria-labelledby="intro-title" className="py-10 md:py-14">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:px-6 lg:gap-20">
        <div className="relative">
          <span
            aria-hidden
            className="absolute -inset-4 rounded-3xl bg-accent motion-safe:rotate-2"
          />
          <div className="relative flex justify-center rounded-3xl border bg-card p-10 shadow-xl">
            <img
              src={logo}
              alt={t('intro.imageAlt')}
              width={573}
              height={709}
              loading="lazy"
              className="h-72 w-auto motion-safe:animate-float"
            />
          </div>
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
          {/* [PLACEHOLDER: OMD licence number of the clinical director, required before going live] */}
          <p className="text-sm font-medium">{t('intro.director')}</p>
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

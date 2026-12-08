import { ArrowRightIcon, QuoteIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Reveal } from '@/components/Reveal';
import clinicalDirection from '@/assets/clinical-direction.webp';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';

/** A short, human introduction beside a photo of the clinic: gives the home page real text for search engines. */
export function IntroSection() {
  const { t } = useTranslation('home');
  return (
    <section aria-labelledby="intro-title" className="overflow-x-clip py-10 md:py-14">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:px-6 lg:gap-20">
        <div className="relative">
          {/* Tilted tinted sheet behind a white mount: frames the photo in the brand's blues. */}
          <span aria-hidden className="absolute -inset-3 rotate-2 rounded-3xl bg-accent" />
          <div className="relative rounded-3xl border bg-card p-4 shadow-xl">
            <img
              src={clinicalDirection}
              alt={t('intro.imageAlt')}
              width={1200}
              height={800}
              loading="lazy"
              className="w-full rounded-2xl"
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
          <p className="text-sm text-muted-foreground">{t('intro.director')}</p>
          <Button asChild size="lg">
            <Link to={pathOf('team')}>
              {t('intro.cta')}
              <ArrowRightIcon aria-hidden />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

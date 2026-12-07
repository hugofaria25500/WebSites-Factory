import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { HeroBackground } from '@/components/HeroBackground';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';

/** First screen of the home page: who you are, in one line, and how to book. */
export function HeroSection() {
  const { t } = useTranslation('home');
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-accent via-background to-background">
      <HeroBackground />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-4 pt-20 pb-32 text-center md:px-6 md:pt-28 md:pb-40">
        <p className="flex items-center gap-4 text-sm font-medium tracking-widest text-primary uppercase">
          <span aria-hidden className="h-px w-8 bg-primary/40" />
          {t('hero.eyebrow')}
          <span aria-hidden className="h-px w-8 bg-primary/40" />
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-balance md:text-7xl">
          {t('hero.title')} <em className="text-primary not-italic">{t('hero.titleHighlight')}</em>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">{t('hero.subtitle')}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link to={pathOf('contact')}>{t('hero.book')}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#services">{t('hero.seeServices')}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

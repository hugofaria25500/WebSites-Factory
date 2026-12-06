import { HeartPulse, Smile } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ContactActions } from '@/components/ContactActions';

/** First screen of the home page: who you are, what you offer and how to get in touch. */
export function HeroSection() {
  const { t } = useTranslation('home');
  return (
    <section className="relative overflow-hidden bg-accent">
      <div aria-hidden className="absolute -top-24 -right-24 size-96 rounded-full bg-primary/10" />
      <div aria-hidden className="absolute -bottom-32 left-1/3 size-80 rounded-full bg-card/60" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-5 md:px-6 md:py-28">
        <div className="space-y-6 md:col-span-3">
          <p className="inline-flex rounded-full bg-card px-4 py-1 text-sm font-medium text-primary shadow-sm">
            {t('hero.eyebrow')}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground md:text-xl">{t('hero.subtitle')}</p>
          <ContactActions />
        </div>
        <div className="space-y-4 rounded-xl bg-card p-6 shadow-lg md:col-span-2">
          <p className="text-sm font-medium text-muted-foreground">{t('hero.areas.areasTitle')}</p>
          <ul className="space-y-3">
            <li className="flex items-center gap-4 rounded-lg bg-accent p-4 text-lg font-medium">
              <HeartPulse className="size-5 text-primary" aria-hidden />
              {t('hero.areas.medical')}
            </li>
            <li className="flex items-center gap-4 rounded-lg bg-accent p-4 text-lg font-medium">
              <Smile className="size-5 text-primary" aria-hidden />
              {t('hero.areas.dental')}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

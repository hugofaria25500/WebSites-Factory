import { useTranslation } from 'react-i18next';
import { ContactActions } from '@/components/ContactActions';

/** First screen of the home page: who you are, what you offer and how to get in touch. */
export function HeroSection() {
  const { t } = useTranslation('home');
  return (
    <section className="bg-accent">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-20 md:px-6 md:py-32">
        <p className="text-sm font-medium tracking-wide text-primary uppercase">
          {t('hero.eyebrow')}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          {t('hero.title')}
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">{t('hero.subtitle')}</p>
        <ContactActions />
      </div>
    </section>
  );
}

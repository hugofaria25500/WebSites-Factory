import { useTranslation } from 'react-i18next';
import { ContactActions } from '@/components/ContactActions';

/** Closing call to action, at the end of content pages. */
export function CtaSection() {
  const { t } = useTranslation('home');
  return (
    <section aria-labelledby="cta-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-16 text-center md:px-6">
        <h2 id="cta-title" className="text-3xl font-semibold tracking-tight">
          {t('finalCta.title')}
        </h2>
        <p className="text-lg opacity-90">{t('finalCta.subtitle')}</p>
        <ContactActions tone="onBrand" className="justify-center" />
      </div>
    </section>
  );
}

import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { agreementIds } from '@/content/agreements';
import { usePageSeo } from '@/hooks/usePageSeo';
import { CtaSection } from '@/sections/CtaSection';

/**
 * Insurers and health subsystems. Health advertising that mentions agreements must also state
 * their restrictions and where the contract terms can be consulted (ERS Regulamento n.º
 * 1058/2016, art. 3.º 2 c): both are part of this page.
 */
export function AgreementsPage() {
  const { t } = useTranslation('agreements');
  usePageSeo({
    title: t('seo.title'),
    description: t('seo.description'),
    path: pathOf('agreements'),
  });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <Section id="agreements">
        <ul className="mx-auto max-w-3xl divide-y rounded-lg border bg-card">
          {agreementIds.map((id) => (
            <li key={id} className="space-y-1 p-5">
              <h2 className="text-lg font-medium">{t(`items.${id}.name`)}</h2>
              <p className="text-muted-foreground">{t(`items.${id}.conditions`)}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto max-w-3xl text-sm text-muted-foreground">{t('whereToConsult')}</p>
      </Section>
      <CtaSection />
    </>
  );
}

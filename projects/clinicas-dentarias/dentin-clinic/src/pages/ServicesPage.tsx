import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { usePageSeo } from '@/hooks/usePageSeo';
import { CtaSection } from '@/sections/CtaSection';
import { ServicesGrid } from '@/sections/ServicesGrid';

export function ServicesPage() {
  const { t } = useTranslation('services');
  usePageSeo({
    title: t('seo.title'),
    description: t('seo.description'),
    path: pathOf('services'),
  });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <Section id="services-list">
        <ServicesGrid />
      </Section>
      <CtaSection />
    </>
  );
}

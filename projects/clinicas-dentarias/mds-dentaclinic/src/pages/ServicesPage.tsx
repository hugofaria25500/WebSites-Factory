import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { serviceCategories } from '@/config/services';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactSection } from '@/sections/ContactSection';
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
      {serviceCategories.map((category, index) => (
        <Section
          key={category}
          id={`services-${category}`}
          title={t(`categories.${category}`)}
          isTinted={index % 2 === 1}
        >
          <ServicesGrid category={category} />
        </Section>
      ))}
      <ContactSection />
    </>
  );
}

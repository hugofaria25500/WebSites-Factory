import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { pathOf } from '@/config/pages';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactSection } from '@/sections/ContactSection';

export function ContactPage() {
  const { t } = useTranslation('contact');
  usePageSeo({ title: t('seo.title'), description: t('seo.description'), path: pathOf('contact') });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <ContactSection />
    </>
  );
}

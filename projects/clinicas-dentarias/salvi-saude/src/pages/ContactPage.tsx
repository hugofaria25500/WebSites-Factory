import { useTranslation } from 'react-i18next';
import { ContactActions } from '@/components/ContactActions';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactDetails } from '@/sections/ContactDetails';

export function ContactPage() {
  const { t } = useTranslation('contact');
  usePageSeo({ title: t('seo.title'), description: t('seo.description'), path: pathOf('contact') });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <Section id="contact-details">
        <ContactActions />
        <ContactDetails />
      </Section>
    </>
  );
}

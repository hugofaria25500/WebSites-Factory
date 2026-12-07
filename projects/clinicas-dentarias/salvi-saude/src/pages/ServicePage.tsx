import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';
import { type ServiceId, servicePath } from '@/config/services';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactSection } from '@/sections/ContactSection';

type ServicePageProps = { id: ServiceId };

/** One service with its own URL, title and description, so it can rank on its own in Google. */
export function ServicePage({ id }: ServicePageProps) {
  const { t } = useTranslation('services');
  usePageSeo({
    // Same strings as lib/page-meta.ts (serviceSeo): a test keeps them equal.
    title: `${t(`items.${id}.title`)} ${t('seoLocation')}`,
    description: `${t(`items.${id}.description`)} ${t('seoSuffix')}`,
    path: servicePath(id),
  });

  return (
    <>
      <PageHeader title={t(`items.${id}.title`)} subtitle={t(`items.${id}.description`)} />
      <Section id="service-details">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="text-lg">{t(`items.${id}.details`)}</p>
          <Button asChild variant="outline">
            <Link to={pathOf('services')}>{t('backToServices')}</Link>
          </Button>
        </div>
      </Section>
      <ContactSection />
    </>
  );
}

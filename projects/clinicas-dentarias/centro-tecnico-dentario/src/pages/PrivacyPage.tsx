import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { site } from '@/config/site';
import { usePageSeo } from '@/hooks/usePageSeo';

// Generic GDPR policy for a site without forms, accounts or tracking cookies (ADR 0007).
// Review it with the client, and update it whenever the site starts collecting data.
const SECTIONS = [
  'controller',
  'data',
  'purpose',
  'retention',
  'sharing',
  'rights',
  'map',
  'cookies',
] as const;

export function PrivacyPage() {
  const { t } = useTranslation('privacy');
  usePageSeo({ title: t('seo.title'), description: t('seo.description'), path: pathOf('privacy') });

  const values = {
    legalName: site.legalName,
    taxId: site.taxId,
    // Without an email, data requests go to the phone.
    email: site.contact.email ?? site.contact.phone,
    address: `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
  };

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('lastUpdated')} />
      <Section id="policy">
        <div className="mx-auto max-w-3xl space-y-8">
          {SECTIONS.map((section) => (
            <section key={section} className="space-y-2">
              <h2 className="text-xl font-semibold tracking-tight">
                {t(`sections.${section}.title`)}
              </h2>
              <p className="text-muted-foreground">{t(`sections.${section}.body`, values)}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}

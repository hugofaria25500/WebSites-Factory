import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { usePageSeo } from '@/hooks/usePageSeo';
import { CtaSection } from '@/sections/CtaSection';
import { TeamGrid } from '@/sections/TeamGrid';

export function TeamPage() {
  const { t } = useTranslation('team');
  usePageSeo({ title: t('seo.title'), description: t('seo.description'), path: pathOf('team') });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <Section id="team">
        <TeamGrid />
      </Section>
      <CtaSection />
    </>
  );
}

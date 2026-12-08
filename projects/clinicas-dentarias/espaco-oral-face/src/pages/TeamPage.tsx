import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { dentists, staff } from '@/content/team';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactSection } from '@/sections/ContactSection';
import { TeamGrid } from '@/sections/TeamGrid';

export function TeamPage() {
  const { t } = useTranslation('team');
  usePageSeo({
    title: t('seo.title'),
    description: t('seo.description'),
    path: pathOf('team'),
  });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <Section id="dentists" title={t('dentists')}>
        <TeamGrid
          members={dentists.map((member) => ({
            ...member,
            role: t(`members.${member.id}.role`),
            areas: t(`members.${member.id}.areas`),
            licence: t('licence', { number: member.licence }),
          }))}
        />
      </Section>
      <Section id="staff" title={t('staff')} isTinted>
        <TeamGrid
          members={staff.map((member) => ({ ...member, role: t(`members.${member.id}.role`) }))}
        />
      </Section>
      <ContactSection />
    </>
  );
}

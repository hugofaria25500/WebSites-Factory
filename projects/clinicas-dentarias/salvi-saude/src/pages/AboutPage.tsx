import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { pathOf } from '@/config/pages';
import { values } from '@/content/values';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactSection } from '@/sections/ContactSection';

export function AboutPage() {
  const { t } = useTranslation('about');
  usePageSeo({ title: t('seo.title'), description: t('seo.description'), path: pathOf('about') });

  return (
    <>
      <PageHeader title={t('title')} />
      <Section id="story">
        <div className="mx-auto max-w-3xl space-y-4">
          <h2 className="text-3xl font-semibold tracking-tight">{t('story.title')}</h2>
          <p className="text-lg text-muted-foreground">{t('story.body')}</p>
        </div>
      </Section>
      <Section id="values" title={t('values.title')} isTinted>
        <ul className="grid gap-8 md:grid-cols-3">
          {values.map(({ id, icon: Icon }) => (
            <li key={id} className="space-y-3">
              <Icon className="size-8 text-primary" aria-hidden />
              <h3 className="text-lg font-medium">{t(`values.items.${id}.title`)}</h3>
              <p className="text-muted-foreground">{t(`values.items.${id}.description`)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <ContactSection />
    </>
  );
}

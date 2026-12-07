import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';
import { usePageSeo } from '@/hooks/usePageSeo';
import { CtaSection } from '@/sections/CtaSection';
import { FaqSection } from '@/sections/FaqSection';
import { HeroSection } from '@/sections/HeroSection';
import { ServicesGrid } from '@/sections/ServicesGrid';
import { TestimonialsSection } from '@/sections/TestimonialsSection';

export function HomePage() {
  const { t } = useTranslation('home');
  usePageSeo({ description: t('seo.description'), path: pathOf('home') });

  return (
    <>
      <HeroSection />
      <Section id="services" title={t('services.title')} subtitle={t('services.subtitle')}>
        <ServicesGrid />
        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link to={pathOf('services')}>{t('services.seeAll')}</Link>
          </Button>
        </div>
      </Section>
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

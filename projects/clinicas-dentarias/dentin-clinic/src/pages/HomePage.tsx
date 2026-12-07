import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactSection } from '@/sections/ContactSection';
import { HeroSection } from '@/sections/HeroSection';
import { IntroSection } from '@/sections/IntroSection';
import { ServicesGrid } from '@/sections/ServicesGrid';
import { TrustBand } from '@/sections/TrustBand';
import { WhyUsSection } from '@/sections/WhyUsSection';

export function HomePage() {
  const { t } = useTranslation('home');
  usePageSeo({
    title: t('seo.title'),
    description: t('seo.description'),
    path: pathOf('home'),
  });

  return (
    <>
      <HeroSection />
      <TrustBand />
      <IntroSection />
      <Section id="services" title={t('services.title')} subtitle={t('services.subtitle')}>
        <ServicesGrid isCompact />
        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link to={pathOf('services')}>{t('services.seeAll')}</Link>
          </Button>
        </div>
      </Section>
      <WhyUsSection />
      <ContactSection />
    </>
  );
}

import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';
import { serviceCategories } from '@/config/services';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactSection } from '@/sections/ContactSection';
import { HeroSection } from '@/sections/HeroSection';
import { IntroSection } from '@/sections/IntroSection';
import { ServicesGrid } from '@/sections/ServicesGrid';
import { ReviewsSection } from '@/sections/ReviewsSection';
import { TrustBand } from '@/sections/TrustBand';
import { WhyUsSection } from '@/sections/WhyUsSection';

export function HomePage() {
  const { t } = useTranslation('home');
  const { t: tServices } = useTranslation('services');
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
        <div className="space-y-12">
          {serviceCategories.map((category) => (
            <div key={category} className="space-y-4">
              <h3 className="text-sm font-semibold tracking-widest text-primary uppercase">
                {tServices(`categories.${category}`)}
              </h3>
              <ServicesGrid category={category} isCompact headingAs="h4" />
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link to={pathOf('services')}>{t('services.seeAll')}</Link>
          </Button>
        </div>
      </Section>
      <WhyUsSection />
      <ContactSection />
      <ReviewsSection />
    </>
  );
}

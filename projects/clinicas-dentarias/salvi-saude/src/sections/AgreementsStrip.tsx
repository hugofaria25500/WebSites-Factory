import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { pathOf } from '@/config/pages';
import { agreementIds } from '@/content/agreements';

/** Names of the agreements on the home page. Conditions are on the agreements page (ERS). */
export function AgreementsStrip() {
  const { t } = useTranslation('agreements');
  return (
    <Section id="agreements-strip" title={t('title')} subtitle={t('subtitle')} isTinted>
      <ul className="flex flex-wrap justify-center gap-3">
        {agreementIds.map((id) => (
          <li
            key={id}
            className="rounded-full border bg-card px-6 py-3 text-base font-medium shadow-sm transition-all hover:border-primary hover:text-primary motion-safe:hover:-translate-y-0.5"
          >
            {t(`items.${id}.name`)}
          </li>
        ))}
      </ul>
      <div className="text-center">
        <Button asChild variant="outline" size="lg">
          <Link to={pathOf('agreements')}>{t('seeConditions')}</Link>
        </Button>
      </div>
    </Section>
  );
}

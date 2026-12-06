import { HeartPulseIcon, MapPinIcon, MessageCircleIcon, ShieldCheckIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { serviceConfigs } from '@/config/services';
import { site } from '@/config/site';
import { agreementIds } from '@/content/agreements';

/** Dark band under the hero with facts that are true by construction (from site.ts). */
export function TrustBand() {
  const { t } = useTranslation('home');
  const items = [
    { icon: MapPinIcon, text: t('trust.location', { city: site.address.city }) },
    { icon: HeartPulseIcon, text: t('trust.services', { count: serviceConfigs.length }) },
    { icon: ShieldCheckIcon, text: t('trust.agreements', { count: agreementIds.length }) },
    { icon: MessageCircleIcon, text: t('trust.booking') },
    ...(site.health?.ersRegistration
      ? [{ icon: ShieldCheckIcon, text: t('trust.ers', { number: site.health.ersRegistration }) }]
      : []),
  ];
  return (
    <section aria-label={t('trust.label')} className="bg-foreground text-background">
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        {items.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-sm font-medium">
            <Icon className="size-5 shrink-0 text-accent" aria-hidden />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}

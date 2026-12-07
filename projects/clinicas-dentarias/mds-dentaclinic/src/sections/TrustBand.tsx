import { LayersIcon, MapPinIcon, MessageCircleIcon, StethoscopeIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CountUp } from '@/components/CountUp';
import { Reveal } from '@/components/Reveal';
import { serviceCategories, serviceConfigs } from '@/config/services';
import { site } from '@/config/site';

/**
 * Card that overlaps the bottom of the hero with facts that are true by construction: the
 * numbers are counted from the config, never typed.
 */
export function TrustBand() {
  const { t } = useTranslation('home');
  const items = [
    {
      icon: StethoscopeIcon,
      value: <CountUp value={serviceConfigs.length} />,
      caption: t('trust.services'),
    },
    {
      icon: LayersIcon,
      value: <CountUp value={serviceCategories.length} />,
      caption: t('trust.areas'),
    },
    { icon: MapPinIcon, value: site.address.city, caption: t('trust.place') },
    { icon: MessageCircleIcon, value: t('trust.bookingValue'), caption: t('trust.booking') },
  ];
  return (
    <section aria-label={t('trust.label')} className="relative z-10 -mt-16 px-4 md:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <ul className="grid divide-y overflow-hidden rounded-2xl border bg-card shadow-xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map(({ icon: Icon, value, caption }) => (
            <li
              key={caption}
              className="group flex items-center gap-4 p-6 transition-colors hover:bg-accent sm:border-b lg:border-b-0"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground motion-safe:group-hover:scale-110">
                <Icon className="size-6" aria-hidden />
              </span>
              <div>
                <p className="text-3xl font-semibold tracking-tight text-primary">{value}</p>
                <p className="text-sm text-muted-foreground">{caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

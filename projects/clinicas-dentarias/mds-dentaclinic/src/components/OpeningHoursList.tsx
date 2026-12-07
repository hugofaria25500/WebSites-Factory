import { useTranslation } from 'react-i18next';
import { site } from '@/config/site';
import { cn } from '@/lib/utils';
import { formatDays } from '@/lib/format';

/** Opening hours from the site config, with weekday names in the visitor's language. */
export function OpeningHoursList({ tone = 'default' }: { tone?: 'default' | 'onDark' }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  if (site.openingHours.length === 0) {
    return <p className="text-sm">{t('contact.hoursPending')}</p>;
  }
  return (
    <div className="space-y-2 text-sm">
      <dl className="space-y-1">
        {site.openingHours.map((hours) => (
          <div key={hours.days.join()} className="flex flex-wrap justify-between gap-x-4">
            <dt className="first-letter:uppercase">{formatDays(hours.days, locale)}</dt>
            <dd
              className={cn(
                'tabular-nums',
                tone === 'onDark' ? 'text-background/70' : 'text-muted-foreground',
              )}
            >
              {hours.opens} – {hours.closes}
            </dd>
          </div>
        ))}
      </dl>
      <p className={tone === 'onDark' ? 'text-background/70' : 'text-muted-foreground'}>
        {t('contact.closedOtherDays')}
      </p>
    </div>
  );
}

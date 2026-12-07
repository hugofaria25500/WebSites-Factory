import { useTranslation } from 'react-i18next';
import { site } from '@/config/site';
import type { OpeningHours } from '@/config/types';
import { cn } from '@/lib/utils';
import { formatDays } from '@/lib/format';

/** One row per set of days: morning and afternoon end up on the same line. */
function groupByDays(openingHours: readonly OpeningHours[]) {
  const rows = new Map<string, { days: OpeningHours['days']; periods: string[] }>();
  for (const { days, opens, closes } of openingHours) {
    const row = rows.get(days.join()) ?? { days, periods: [] };
    row.periods.push(`${opens} – ${closes}`);
    rows.set(days.join(), row);
  }
  return [...rows.values()];
}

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
        {groupByDays(site.openingHours).map(({ days, periods }) => (
          <div key={days.join()}>
            <dt className="first-letter:uppercase">{formatDays(days, locale)}</dt>
            <dd
              className={cn(
                'tabular-nums',
                tone === 'onDark' ? 'text-background/70' : 'text-muted-foreground',
              )}
            >
              {periods.join(', ')}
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

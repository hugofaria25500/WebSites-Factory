import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import type { HealthRegistration as HealthRegistrationData } from '@/config/types';

type HealthRegistrationProps = {
  health: HealthRegistrationData | undefined;
  className?: string;
};

/**
 * ERS registration, establishment registry and operating licence numbers: required in every
 * health advertisement (ERS Regulamento n.º 1058/2016, art. 2.º 3). Renders nothing when the
 * site has no `health` block or all of its numbers are empty.
 */
export function HealthRegistration({ health, className }: HealthRegistrationProps) {
  const { t } = useTranslation();
  const lines = [
    health?.ersRegistration && t('health.ersRegistration', { number: health.ersRegistration }),
    health?.establishmentRegistry &&
      t('health.establishmentRegistry', { number: health.establishmentRegistry }),
    health?.operatingLicence && t('health.operatingLicence', { number: health.operatingLicence }),
  ].filter(Boolean);
  if (lines.length === 0) return null;
  return (
    <ul className={cn('space-y-1 text-sm text-muted-foreground', className)}>
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

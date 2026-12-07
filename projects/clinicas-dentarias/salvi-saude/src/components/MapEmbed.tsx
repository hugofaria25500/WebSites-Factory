import { useTranslation } from 'react-i18next';
import { site } from '@/config/site';

/**
 * Google Maps centred on the clinic's pin. It loads with the page, so the visitor's browser
 * contacts Google as soon as it is shown: the privacy page, section "Mapa", says so.
 */
export function MapEmbed() {
  const { t } = useTranslation();
  const { latitude, longitude } = site.address;
  return (
    <iframe
      title={t('contactSection.mapTitle')}
      src={`https://www.google.com/maps?q=${latitude},${longitude}&z=17&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="size-full min-h-96 border-0"
    />
  );
}

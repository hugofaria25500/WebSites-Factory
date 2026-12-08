import { useTranslation } from 'react-i18next';
import { site } from '@/config/site';

/**
 * Google Maps of the clinic's location. It loads with the page, so the visitor's browser
 * contacts Google as soon as it is shown: the privacy page, section "Mapa", says so.
 */
export function MapEmbed() {
  const { t } = useTranslation();
  const { latitude, longitude, street, postalCode, city, mapQuery } = site.address;
  // The pin when we have its coordinates, otherwise the postal address.
  const query =
    latitude === undefined
      ? encodeURIComponent(mapQuery ?? `${site.name}, ${street}, ${postalCode} ${city}`)
      : `${String(latitude)},${String(longitude)}`;
  return (
    <iframe
      title={t('contactSection.mapTitle')}
      src={`https://www.google.com/maps?q=${query}&z=17&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="size-full min-h-96 border-0"
    />
  );
}

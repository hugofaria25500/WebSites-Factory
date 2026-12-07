import { MapPinIcon } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';

/**
 * Google Maps of the clinic's address. It loads only after the visitor clicks, so no Google
 * request (and no cookie) happens on a normal visit: see the privacy page, section "Mapa".
 */
export function MapEmbed() {
  const { t } = useTranslation();
  const [isLoaded, setIsLoaded] = useState(false);
  const query = encodeURIComponent(
    `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
  );
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-card text-foreground">
      {isLoaded ? (
        <iframe
          title={t('contactSection.mapTitle')}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full border-0"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-3 bg-accent p-4 text-center">
          <MapPinIcon className="size-8 text-primary" aria-hidden />
          <Button
            onClick={() => {
              setIsLoaded(true);
            }}
          >
            {t('contactSection.showMap')}
          </Button>
          <p className="text-xs text-muted-foreground">{t('contactSection.mapNotice')}</p>
        </div>
      )}
    </div>
  );
}

import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HealthRegistration } from '@/components/HealthRegistration';
import { OpeningHoursList } from '@/components/OpeningHoursList';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { mailtoUrl, telUrl } from '@/lib/contact-links';

/** Phone, email, address with directions, and opening hours. */
export function ContactDetails() {
  const { t } = useTranslation();
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <dl className="space-y-6">
        <div className="flex gap-3">
          <PhoneIcon className="mt-0.5 size-5 text-primary" aria-hidden />
          <div>
            <dt className="text-sm font-medium">{t('contact.phoneLabel')}</dt>
            <dd>
              <a href={telUrl(site.contact.phone)} className="text-lg hover:underline">
                {site.contact.phone}
              </a>
            </dd>
          </div>
        </div>
        <div className="flex gap-3">
          <MailIcon className="mt-0.5 size-5 text-primary" aria-hidden />
          <div>
            <dt className="text-sm font-medium">{t('contact.emailLabel')}</dt>
            <dd>
              <a href={mailtoUrl(site.contact.email)} className="text-lg hover:underline">
                {site.contact.email}
              </a>
            </dd>
          </div>
        </div>
        <div className="flex gap-3">
          <MapPinIcon className="mt-0.5 size-5 text-primary" aria-hidden />
          <div className="space-y-2">
            <dt className="text-sm font-medium">{t('contact.addressLabel')}</dt>
            <dd className="text-lg">
              {site.address.street}, {site.address.postalCode} {site.address.city}
            </dd>
            <dd>
              <Button asChild variant="outline">
                <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {t('contact.directions')}
                </a>
              </Button>
            </dd>
          </div>
        </div>
      </dl>
      <div className="space-y-3 rounded-lg border bg-card p-6">
        <h2 className="text-lg font-medium">{t('contact.hoursLabel')}</h2>
        <OpeningHoursList />
        <HealthRegistration health={site.health} />
      </div>
    </div>
  );
}

import {
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
  ClockIcon,
  StarIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { HealthRegistration } from '@/components/HealthRegistration';
import { MapEmbed } from '@/components/MapEmbed';
import { PhoneLinks } from '@/components/PhoneLinks';
import { OpeningHoursList } from '@/components/OpeningHoursList';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { mailtoUrl, whatsappUrl } from '@/lib/contact-links';

/** Closing block of every content page: how to book, where we are, registration and complaints. */
export function ContactSection() {
  const { t } = useTranslation();
  const { email } = site.contact;
  const rows: { icon: typeof PhoneIcon; label: string; value: ReactNode }[] = [
    {
      icon: MapPinIcon,
      label: t('contact.addressLabel'),
      value: (
        <>
          {site.address.street}
          <br />
          {site.address.postalCode} {site.address.city}
        </>
      ),
    },
    {
      icon: PhoneIcon,
      label: t('contact.phoneLabel'),
      value: <PhoneLinks />,
    },
    ...(email
      ? [
          {
            icon: MailIcon,
            label: t('contact.emailLabel'),
            value: (
              <a href={mailtoUrl(email)} className="break-all">
                {email}
              </a>
            ),
          },
        ]
      : []),
    { icon: ClockIcon, label: t('contact.hoursLabel'), value: <OpeningHoursList /> },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-accent py-10 md:py-14">
      <Reveal className="mx-auto grid max-w-6xl gap-8 px-4 md:px-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-8 rounded-2xl border bg-card p-8 shadow-sm md:p-10">
          <header className="space-y-4">
            <p className="flex items-center gap-3 text-sm font-medium tracking-widest text-primary uppercase">
              <span aria-hidden className="h-px w-8 bg-primary/40" />
              {t('contactSection.eyebrow')}
            </p>
            <h2 id="contact-title" className="text-4xl font-semibold tracking-tight md:text-5xl">
              {t('contactSection.title')}
            </h2>
            <p className="text-lg text-muted-foreground">{t('contactSection.text')}</p>
          </header>
          <ul className="divide-y">
            {rows.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-4 py-4 first:pt-0">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {label}
                  </p>
                  <div className="text-base font-medium [&_a]:hover:text-primary">{value}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            {site.contact.whatsapp && (
              <Button asChild size="lg">
                <a
                  href={whatsappUrl(site.contact.whatsapp, t('contact.whatsappMessage'))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircleIcon aria-hidden />
                  {t('contact.whatsapp')}
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline">
              <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">
                <StarIcon aria-hidden />
                {t('contactSection.reviews')}
              </a>
            </Button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="relative flex-1 overflow-hidden rounded-2xl border shadow-sm">
            <MapEmbed />
          </div>
          <HealthRegistration health={site.health} />
        </div>
      </Reveal>
    </section>
  );
}

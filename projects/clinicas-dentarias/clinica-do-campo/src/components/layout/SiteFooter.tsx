import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { HealthRegistration } from '@/components/HealthRegistration';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { OpeningHoursList } from '@/components/OpeningHoursList';
import { PhoneLinks } from '@/components/PhoneLinks';
import { FacebookIcon, InstagramIcon } from '@/components/SocialIcons';
import { pages, pathOf } from '@/config/pages';
import { serviceCategories } from '@/config/services';
import { site } from '@/config/site';
import { mailtoUrl } from '@/lib/contact-links';

// Portuguese law (DL 74/2017) requires businesses with a website to link the online
// Complaints Book (Livro de Reclamações) visibly.
const COMPLAINTS_BOOK_URL = 'https://www.livroreclamacoes.pt/';

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

const linkClass = 'text-background/70 transition-colors hover:text-background';

export function SiteFooter() {
  const { t } = useTranslation();
  const socialLinks = Object.entries(site.social).filter(([network]) => network in socialIcons);
  const navPages = pages.filter((page) => page.isInNav);
  return (
    <footer className="relative bg-foreground text-background">
      <div aria-hidden className="h-1 bg-linear-to-r from-primary via-highlight to-primary" />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="space-y-5">
          <div className="w-fit rounded-xl bg-card p-3">
            <BrandLogo />
          </div>
          <p className="text-sm text-background/70">{t('footer.about')}</p>
          {socialLinks.length > 0 && (
            <ul className="flex gap-3" aria-label={t('footer.social')}>
              {socialLinks.map(([network, url]) => {
                const Icon = socialIcons[network];
                return (
                  Icon && (
                    <li key={network}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={network}
                        className="flex size-10 items-center justify-center rounded-full border border-background/20 transition-colors hover:border-background hover:bg-background hover:text-foreground"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  )
                );
              })}
            </ul>
          )}
        </div>

        <nav aria-label={t('footer.nav')} className="space-y-4">
          <p className="text-sm font-semibold tracking-widest uppercase">{t('footer.nav')}</p>
          <ul className="space-y-2 text-sm">
            {navPages.map((page) => (
              <li key={page.id}>
                <Link to={page.path} className={linkClass}>
                  {t(`nav.${page.id}`)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="pt-2 text-sm font-semibold tracking-widest uppercase">
            {t('footer.areas')}
          </p>
          <ul className="space-y-2 text-sm">
            {serviceCategories.map((category) => (
              <li key={category}>
                <Link to={`${pathOf('services')}#services-${category}`} className={linkClass}>
                  {t(`footer.categories.${category}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4">
          <p className="text-sm font-semibold tracking-widest uppercase">{t('footer.contact')}</p>
          <address className="space-y-3 text-sm not-italic">
            <p className="flex gap-3">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden />
              <span className="text-background/70">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </span>
            </p>
            <p className="flex gap-3">
              <PhoneIcon className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden />
              <PhoneLinks linkClassName={linkClass} />
            </p>
            {site.contact.email && (
              <p className="flex gap-3">
                <MailIcon className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden />
                <a href={mailtoUrl(site.contact.email)} className={linkClass}>
                  {site.contact.email}
                </a>
              </p>
            )}
          </address>
          <HealthRegistration health={site.health} className="text-background/70" />
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold tracking-widest uppercase">
            {t('contact.hoursLabel')}
          </p>
          <OpeningHoursList tone="onDark" />
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-background/60 md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            {t('footer.rights', { year: new Date().getFullYear(), legalName: site.legalName })} ·{' '}
            {t('footer.taxId', { taxId: site.taxId })}
          </p>
          <ul className="flex flex-wrap gap-4">
            <li>
              <Link to={pathOf('privacy')} className="transition-colors hover:text-background">
                {t('nav.privacy')}
              </Link>
            </li>
            <li>
              <a
                href={COMPLAINTS_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-background"
              >
                {t('footer.complaints')}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

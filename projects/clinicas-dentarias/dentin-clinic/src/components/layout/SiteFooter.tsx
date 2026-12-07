import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { HealthRegistration } from '@/components/HealthRegistration';
import { OpeningHoursList } from '@/components/OpeningHoursList';
import { pathOf } from '@/config/pages';
import { site } from '@/config/site';
import { mailtoUrl, telUrl } from '@/lib/contact-links';

// Portuguese law (DL 74/2017) requires businesses with a website to link the online
// Complaints Book (Livro de Reclamações) visibly.
const COMPLAINTS_BOOK_URL = 'https://www.livroreclamacoes.pt/';

export function SiteFooter() {
  const { t } = useTranslation();
  const socialLinks = Object.entries(site.social);
  return (
    <footer className="border-t bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="space-y-3 text-sm">
          <p className="text-base font-semibold">{site.name}</p>
          <address className="space-y-1 text-muted-foreground not-italic">
            <p>{site.address.street}</p>
            <p>
              {site.address.postalCode} {site.address.city}
            </p>
            <p>
              <a href={telUrl(site.contact.phone)} className="hover:text-foreground">
                {site.contact.phone}
              </a>
            </p>
            <p>
              <a href={mailtoUrl(site.contact.email)} className="hover:text-foreground">
                {site.contact.email}
              </a>
            </p>
          </address>
          <HealthRegistration health={site.health} />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold">{t('contact.hoursLabel')}</p>
          <OpeningHoursList />
        </div>

        {socialLinks.length > 0 && (
          <nav aria-label={t('footer.social')} className="space-y-3 text-sm">
            <p className="font-semibold">{t('footer.social')}</p>
            <ul className="space-y-1">
              {socialLinks.map(([network, url]) => (
                <li key={network}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground capitalize hover:text-foreground"
                  >
                    {network}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            {t('footer.rights', { year: new Date().getFullYear(), legalName: site.legalName })} ·{' '}
            {t('footer.taxId', { taxId: site.taxId })}
          </p>
          <ul className="flex flex-wrap gap-4">
            <li>
              <Link to={pathOf('privacy')} className="hover:text-foreground">
                {t('nav.privacy')}
              </Link>
            </li>
            <li>
              <a
                href={COMPLAINTS_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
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

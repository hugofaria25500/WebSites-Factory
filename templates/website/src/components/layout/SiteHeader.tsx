import { MenuIcon, PhoneIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { pages } from '@/config/pages';
import { site } from '@/config/site';
import { telUrl } from '@/lib/contact-links';
import { cn } from '@/lib/utils';

const navPages = pages.filter((page) => page.isInNav);

export function SiteHeader() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navLinks = navPages.map((page) => (
    <li key={page.id}>
      <NavLink
        to={page.path}
        end
        onClick={closeMenu}
        className={({ isActive }) =>
          cn(
            'block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted',
            isActive ? 'text-primary' : 'text-foreground',
          )
        }
      >
        {t(`nav.${page.id}`)}
      </NavLink>
    </li>
  ));

  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link to="/" className="text-lg font-semibold tracking-tight" onClick={closeMenu}>
          {site.name}
        </Link>

        <nav aria-label={t('nav.main')} className="hidden md:block">
          <ul className="flex items-center gap-1">{navLinks}</ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button asChild className="hidden sm:inline-flex">
            <a href={telUrl(site.contact.phone)}>
              <PhoneIcon aria-hidden />
              {site.contact.phone}
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => {
              setIsMenuOpen((isOpen) => !isOpen);
            }}
          >
            {isMenuOpen ? <XIcon aria-hidden /> : <MenuIcon aria-hidden />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label={t('nav.main')} className="border-t md:hidden">
          <ul className="mx-auto max-w-6xl space-y-1 px-4 py-3">{navLinks}</ul>
        </nav>
      )}
    </header>
  );
}

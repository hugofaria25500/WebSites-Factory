import { MenuIcon, PhoneIcon, XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { PhoneLinks } from '@/components/PhoneLinks';
import { Button } from '@/components/ui/button';
import { pages, pathOf } from '@/config/pages';
import { site } from '@/config/site';
import { telUrl } from '@/lib/contact-links';
import { cn } from '@/lib/utils';

const navPages = pages.filter((page) => page.isInNav);

export function SiteHeader() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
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
    <header
      className={cn(
        'sticky top-0 z-30 border-b bg-background/90 backdrop-blur transition-shadow',
        isScrolled && 'shadow-md',
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-[height] duration-200 md:px-6',
          isScrolled ? 'h-16' : 'h-20',
        )}
      >
        <BrandLogo onClick={closeMenu} />

        <nav aria-label={t('nav.main')} className="hidden md:block">
          <ul className="flex items-center gap-1">{navLinks}</ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <PhoneLinks
            hasIcon
            className="hidden px-2 text-sm leading-tight font-medium lg:flex"
            linkClassName="py-0.5 transition-colors hover:text-primary"
          />
          <Button asChild variant="outline" size="icon" className="lg:hidden">
            <a href={telUrl(site.contact.phone)} aria-label={t('contact.call')}>
              <PhoneIcon aria-hidden />
            </a>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <Link to={pathOf('contact')}>{t('nav.book')}</Link>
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

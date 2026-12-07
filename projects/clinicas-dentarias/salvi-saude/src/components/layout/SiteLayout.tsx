import { useTranslation } from 'react-i18next';
import { Outlet, ScrollRestoration } from 'react-router';
import { HighlightTarget } from '@/components/HighlightTarget';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** Shell of every page: skip link, header, content, footer and the floating WhatsApp button. */
export function SiteLayout() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-background px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t('skipToContent')}
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      {/* Every navigation starts at the top of the new page; back/forward restore the position. */}
      <ScrollRestoration />
      <HighlightTarget />
    </div>
  );
}

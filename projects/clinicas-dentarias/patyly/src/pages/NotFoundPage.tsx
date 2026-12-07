import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { Button } from '@/components/ui/button';
import { usePageSeo } from '@/hooks/usePageSeo';

export function NotFoundPage() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  // The server answers 200 for every path (SPA), so tell search engines not to index this one.
  usePageSeo({
    title: t('notFound.title'),
    description: t('notFound.description'),
    path: pathname,
    isNoIndex: true,
  });

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">{t('notFound.title')}</h1>
      <p className="text-muted-foreground">{t('notFound.description')}</p>
      <Button asChild size="lg">
        <Link to="/">{t('notFound.home')}</Link>
      </Button>
    </div>
  );
}

import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';

/** Shown when a page crashes while rendering. */
export function RouteErrorBoundary() {
  const { t } = useTranslation();
  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">{t('errorState.title')}</h1>
      <p className="text-muted-foreground">{t('errorState.description')}</p>
      <Button
        onClick={() => {
          window.location.reload();
        }}
      >
        {t('errorState.retry')}
      </Button>
    </main>
  );
}

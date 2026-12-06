import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { SUPPORTED_LANGUAGES } from '@/i18n/resources';

/** Switches to the next supported language. Portuguese-only site? Remove it from SiteHeader. */
export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  const current = SUPPORTED_LANGUAGES.findIndex((language) => language === i18n.resolvedLanguage);
  const next =
    SUPPORTED_LANGUAGES[(current + 1) % SUPPORTED_LANGUAGES.length] ?? SUPPORTED_LANGUAGES[0];
  return (
    <Button
      variant="ghost"
      size="sm"
      lang={next}
      aria-label={t('language.switchTo', { language: t(`language.${next}`) })}
      onClick={() => {
        void i18n.changeLanguage(next);
      }}
    >
      {next.slice(0, 2).toUpperCase()}
    </Button>
  );
}

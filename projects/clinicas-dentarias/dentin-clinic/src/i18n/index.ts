import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, defaultNS, resources } from './resources';

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    defaultNS,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,
    // Only an explicit choice (language switcher) changes the language; the browser language is
    // ignored on purpose. Googlebot renders pages with an English browser: following it would
    // get the Portuguese URLs indexed with English text.
    detection: {
      order: ['localStorage'],
      lookupLocalStorage: 'language',
      caches: ['localStorage'],
    },
    interpolation: { escapeValue: false }, // React already escapes
  });

// Keep <html lang> in sync for screen readers, translators and search engines.
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

export default i18n;

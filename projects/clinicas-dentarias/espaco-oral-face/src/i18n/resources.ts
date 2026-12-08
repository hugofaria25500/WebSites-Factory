import commonEn from './locales/en/common.json';
import contactEn from './locales/en/contact.json';
import homeEn from './locales/en/home.json';
import privacyEn from './locales/en/privacy.json';
import servicesEn from './locales/en/services.json';
import teamEn from './locales/en/team.json';
import commonPt from './locales/pt-PT/common.json';
import contactPt from './locales/pt-PT/contact.json';
import homePt from './locales/pt-PT/home.json';
import privacyPt from './locales/pt-PT/privacy.json';
import servicesPt from './locales/pt-PT/services.json';
import teamPt from './locales/pt-PT/team.json';

export const DEFAULT_LANGUAGE = 'pt-PT';
const LANGUAGES = ['pt-PT', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];
/**
 * Portuguese-only site (e.g. health care aimed at residents, see the niche playbook): keep just
 * 'pt-PT' in LANGUAGES and delete the en/ files. The language switcher then hides itself.
 */
export const SUPPORTED_LANGUAGES: readonly Language[] = LANGUAGES;

export const defaultNS = 'common';

/** One namespace per page, plus `common`. Add a new page's JSON to BOTH languages. */
export const resources = {
  'pt-PT': {
    common: commonPt,
    home: homePt,
    services: servicesPt,
    contact: contactPt,
    privacy: privacyPt,
    team: teamPt,
  },
  en: {
    common: commonEn,
    home: homeEn,
    services: servicesEn,
    contact: contactEn,
    privacy: privacyEn,
    team: teamEn,
  },
} as const;

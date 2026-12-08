// Types for the site configuration. Kept free of React and browser APIs: the Vite SEO plugin
// (plugins/seo.ts) imports the config at build time, in Node.

export type Weekday =
  'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type OpeningHours = {
  days: readonly Weekday[];
  /** 24h "HH:MM". */
  opens: string;
  closes: string;
};

/**
 * Registration data that Portuguese law requires in every health advertisement, websites
 * included (ERS Regulamento n.º 1058/2016, art. 2.º). Leave the whole block out for sites that
 * are not about health care.
 */
export type HealthRegistration = {
  /** Registration number of the entity at the ERS (Entidade Reguladora da Saúde). */
  ersRegistration?: string;
  /** Registry number of the establishment at the ERS, when the site is about the establishment. */
  establishmentRegistry?: string;
  /** Operating licence number, when the establishment needs a licence for its activity. */
  operatingLicence?: string;
};

export type SiteConfig = {
  /** Public brand name, shown in the header and page titles. */
  name: string;
  /** Shorter name for page titles, when `name` would push them past 60 characters. */
  titleName?: string;
  /** Legal entity, shown in the footer and the privacy policy. */
  legalName: string;
  /** Portuguese tax number (NIF/NIPC) of the legal entity. */
  taxId: string;
  /** Production URL, no trailing slash. Used for canonical links, sitemap and Open Graph. */
  url: string;
  /** Default meta description (pt-PT), 50–160 characters. Pages override it. */
  description: string;
  /** schema.org type of the business: LocalBusiness, Dentist, HealthClub, Restaurant... */
  businessType: string;
  /** Open Graph image under public/ (1200×630), e.g. "/og-image.jpg". Empty = none. */
  ogImage: string;
  contact: {
    /** As displayed, international format: "+351 210 000 000". */
    phone: string;
    /** Optional mobile number, same format as `phone`. */
    mobile?: string;
    /** WhatsApp number, digits only with country code: "351910000000". Empty = no WhatsApp. */
    whatsapp: string;
    email?: string;
  };
  address: {
    street: string;
    postalCode: string;
    city: string;
    region: string;
    /** ISO 3166-1 alpha-2: "PT". */
    country: string;
    /** Link to the business's Google Maps listing (also used by the "see reviews" button). */
    mapsUrl: string;
    /** Search that makes the embedded map find the Google listing, when name + address don't. */
    mapQuery?: string;
    /** From the Google Maps listing: right-click the pin → first line. */
    latitude?: number;
    longitude?: number;
  };
  openingHours: readonly OpeningHours[];
  /** Health-care sites only: the registration numbers shown in the footer and contact page. */
  health?: HealthRegistration;
  /** Full profile URLs. Leave a network out if the business doesn't use it. */
  social: Partial<Record<'instagram' | 'facebook' | 'linkedin' | 'tiktok' | 'youtube', string>>;
};

export type PageConfig = {
  /** Stable id: names the i18n keys (`common:nav.<id>`) and the page component in the router. */
  id: string;
  /** URL path in Portuguese (the site's main market): "/servicos", not "/services". */
  path: string;
  /** Shown in the header navigation. */
  isInNav: boolean;
  /** Listed in sitemap.xml (false for legal pages you don't want to rank). */
  isInSitemap: boolean;
};

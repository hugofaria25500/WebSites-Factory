import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Clínica do Campo',
  legalName: 'SBO - Spínola & Braz de Oliveira, Lda', // from the logo
  taxId: '210 000 000', // [PLACEHOLDER: NIF real — stand-in]
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description: 'Clínica do Campo, clínica dentária em Santana, Sesimbra. Marque a sua consulta.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  // The clinic has no email, as far as the owner knows: the site shows none.
  contact: {
    phone: '+351 212 683 307',
    mobile: '+351 912 523 655',
    whatsapp: '351912523655', // [PLACEHOLDER: confirmar que o telemóvel tem WhatsApp]
  },
  address: {
    street: 'Av. João Paulo II, n.º 4',
    postalCode: '2970-002',
    city: 'Santana',
    region: 'Setúbal',
    country: 'PT',
    // [PLACEHOLDER: link da ficha no Google Maps e coordenadas]
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+do+Campo+Santana+Sesimbra',
  },
  // Two entries for the same days = a lunch break.
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '13:00',
    },
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '14:00',
      closes: '18:00',
    },
  ],
  // [PLACEHOLDER: números da ERS e licença — add `health` here; required before going live]
  social: {},
};

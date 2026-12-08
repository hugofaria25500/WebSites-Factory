import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Clínica de Medicina Dentária Conceição Felizardo',
  titleName: 'Clínica Conceição Felizardo',
  legalName: 'Clínica de Medicina Dentária do Montijo de Maria da Conceição Felizardo, Lda',
  // [PLACEHOLDER: NIF]
  taxId: '000 000 000',
  // [PLACEHOLDER: domínio]
  url: 'https://www.example.pt',
  description:
    'Clínica de Medicina Dentária Conceição Felizardo, no Montijo. Marque a sua consulta por telefone ou WhatsApp.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 212 316 031',
    mobile: '+351 968 739 132',
    whatsapp: '351968739132', // [PLACEHOLDER: confirmar que o telemóvel tem WhatsApp]
    email: 'cmdm.conceicaofelizardo@gmail.com',
  },
  address: {
    street: 'Rua Joaquim Serra, 161, R/C Esq.',
    postalCode: '2870-345',
    city: 'Montijo',
    region: 'Setúbal',
    country: 'PT',
    mapQuery: 'Clínica de Medicina Dentária do Montijo, Rua Joaquim Serra 161, 2870-345 Montijo',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+de+Medicina+Dent%C3%A1ria+do+Montijo+Rua+Joaquim+Serra+161',
  },
  // Two entries for the same days = a lunch break.
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:30',
      closes: '13:00',
    },
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '14:30',
      closes: '20:00',
    },
  ],
  // [PLACEHOLDER: números da ERS e licença — add `health` here; required before going live]
  social: {},
};

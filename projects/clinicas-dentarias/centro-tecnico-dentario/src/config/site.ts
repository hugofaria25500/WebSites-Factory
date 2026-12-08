import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Centro Técnico Dentário',
  // [PLACEHOLDER: confirmar designação legal e NIF] From a public company directory (eInforma).
  legalName: 'Guardado da Silva - Centro Técnico Dentário, Lda',
  taxId: '515067067',
  // [PLACEHOLDER: domínio] centrotecnicodentario.pt was the old site's, but no longer resolves.
  url: 'https://www.example.pt',
  description:
    'Centro Técnico Dentário, clínica dentária na Charneca da Caparica. Marque por telefone ou WhatsApp.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 212 973 976',
    mobile: '+351 925 818 814',
    whatsapp: '351925818814', // [PLACEHOLDER: confirmar que o telemóvel tem WhatsApp]
    email: 'centrotecnicodentario@gmail.com',
  },
  address: {
    // [PLACEHOLDER: confirmar morada] From public directories; an older one says Rua Marco Cabaço.
    street: 'Rua António Andrade, 1129',
    postalCode: '2820-287',
    city: 'Charneca da Caparica',
    region: 'Setúbal',
    country: 'PT',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Centro+T%C3%A9cnico+Dent%C3%A1rio+Charneca+da+Caparica',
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
      opens: '15:00',
      closes: '19:00',
    },
    { days: ['Saturday'], opens: '09:00', closes: '13:00' },
  ],
  // [PLACEHOLDER: números da ERS e licença — add `health` here; required before going live]
  social: {},
};

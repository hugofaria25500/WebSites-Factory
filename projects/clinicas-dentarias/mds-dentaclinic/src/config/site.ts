import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'MDS Dentaclinic',
  legalName: 'MDS Dentaclinic',
  // [PLACEHOLDER: NIF real — 210 000 000 is a stand-in]
  taxId: '210 000 000',
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description:
    'MDS Dentaclinic, clínica médica dentária na Charneca da Caparica. Marque por telefone ou WhatsApp.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 218 015 968',
    mobile: '+351 937 328 205',
    whatsapp: '351937328205',
    email: 'mds.dentaclinic@gmail.com',
  },
  address: {
    street: 'Rua 25 de Abril, n.º 140, loja 7',
    postalCode: '2820-492',
    city: 'Charneca da Caparica',
    region: 'Setúbal',
    country: 'PT',
    // [PLACEHOLDER: link da ficha no Google Maps e coordenadas (latitude, longitude)]
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=MDS+Dentaclinic+Charneca+da+Caparica',
  },
  // From the clinic's Google listing. Two entries for the same days = a lunch break.
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '13:00',
    },
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '14:00',
      closes: '19:00',
    },
    { days: ['Saturday'], opens: '09:00', closes: '13:00' },
  ],
  // [PLACEHOLDER: números da ERS e licença — add `health` here; required before going live]
  // [PLACEHOLDER: link do Facebook e outras redes]
  social: {},
};

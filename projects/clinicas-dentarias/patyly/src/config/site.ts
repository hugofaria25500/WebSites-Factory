import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Patyly',
  // [PLACEHOLDER: confirmar designação legal (from an old flyer) and the real NIF]
  legalName: 'Patyly Clínica Médica Dentária, Lda',
  taxId: '210 000 000',
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description:
    'Patyly, clínica médica dentária na Amora. Marque a sua consulta por telefone ou WhatsApp.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 915 771 629',
    whatsapp: '351915771629', // [PLACEHOLDER: confirmar que o número tem WhatsApp]
    email: 'patyly.clinica@gmail.com',
  },
  address: {
    street: 'Rua Jaime Cortesão, 5, loja Esq.',
    postalCode: '2845-372',
    city: 'Amora',
    region: 'Setúbal',
    country: 'PT',
    // [PLACEHOLDER: link da ficha no Google Maps e coordenadas]
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Patyly+Cl%C3%ADnica+Dent%C3%A1ria+Amora',
  },
  // From the clinic's Google listing.
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  // [PLACEHOLDER: números da ERS e licença — add `health` here; required before going live]
  social: {},
};

import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Espaço Oral Face',
  legalName: 'Sorriso Fascinante, Lda',
  taxId: '515979279',
  url: 'https://www.espacooralface.com',
  description:
    'Espaço Oral Face, clínica de medicina dentária e estética facial em Santana, Sesimbra. Marque a sua consulta.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 211 997 348',
    mobile: '+351 963 994 605',
    whatsapp: '351963994605',
    // [PLACEHOLDER: confirmar email] The old site also shows espacooralface@gmail.com (no dot).
    email: 'espaco.oralface@gmail.com',
  },
  address: {
    street: 'Rua da Almoínha, n.º 2, loja 2A',
    postalCode: '2970-037',
    city: 'Santana',
    region: 'Setúbal',
    country: 'PT',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Espa%C3%A7o+Oral+Face+Santana+Sesimbra',
  },
  // Two entries for the same days = a lunch break.
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '13:00',
    },
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '14:30',
      closes: '19:00',
    },
  ],
  // [PLACEHOLDER: n.º de inscrição da entidade na ERS — the old site only shows the two below]
  health: { establishmentRegistry: 'E166721', operatingLicence: '22947' },
  social: {
    instagram: 'https://www.instagram.com/espaco.oralface',
    facebook: 'https://www.facebook.com/EspacoOralFace',
  },
};

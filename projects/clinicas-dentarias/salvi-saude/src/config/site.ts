import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Salvi-Saúde',
  legalName: '[PLACEHOLDER: designação legal]',
  taxId: '[PLACEHOLDER: NIF]',
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description:
    'Salvi-Saúde, clínica médica e dentária na Amora. Marque a sua consulta pelo telefone ou WhatsApp.',
  businessType: 'MedicalClinic',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 210 000 000',
    whatsapp: '351910000000',
    email: 'geral@example.pt',
  },
  address: {
    street: 'Rua Exemplo, 1',
    postalCode: '1000-001',
    city: 'Amora',
    region: 'Setúbal',
    country: 'PT',
    mapsUrl: 'https://maps.google.com/?q=Salvi-Saúde+Clínica+Médica+e+Dentária+Amora',
  },
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
    { days: ['Saturday'], opens: '09:00', closes: '13:00' },
  ],
  social: {
    facebook: 'https://www.facebook.com/salvisaudecmd/',
  },
};

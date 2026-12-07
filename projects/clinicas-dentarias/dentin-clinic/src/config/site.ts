import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Dentin Clinic',
  legalName: 'Empresa Exemplo, Lda.',
  taxId: '500000000',
  url: 'https://www.example.pt',
  description:
    'Empresa Exemplo: serviços de qualidade em Lisboa. Marque já pelo telefone ou WhatsApp.',
  businessType: 'LocalBusiness',
  ogImage: '',
  contact: {
    phone: '+351 210 000 000',
    whatsapp: '351910000000',
    email: 'geral@example.pt',
  },
  address: {
    street: 'Rua Exemplo, 1',
    postalCode: '1000-001',
    city: 'Lisboa',
    region: 'Lisboa',
    country: 'PT',
    mapsUrl: 'https://maps.google.com/?q=Lisboa',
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
    instagram: 'https://www.instagram.com/dentinclinicazeitao/',
    facebook: 'https://www.facebook.com/Dentinclinic/',
  },
};

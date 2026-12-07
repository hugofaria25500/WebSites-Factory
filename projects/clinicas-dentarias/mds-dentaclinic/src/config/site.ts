import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'MDS Dentaclinic',
  legalName: '[PLACEHOLDER: designação legal]',
  taxId: '[PLACEHOLDER: NIF]',
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description:
    'MDS Dentaclinic, clínica dentária. Marque a sua consulta pelo telefone ou WhatsApp.',
  businessType: 'Dentist',
  ogImage: '',
  // [PLACEHOLDER: telefone, WhatsApp e email reais]
  contact: {
    phone: '+351 210 000 000',
    whatsapp: '351910000000',
    email: 'geral@example.pt',
  },
  // [PLACEHOLDER: morada e link do Google Maps]
  address: {
    street: 'Rua Exemplo, 1',
    postalCode: '1000-001',
    city: '[PLACEHOLDER: localidade]',
    region: '[PLACEHOLDER: distrito]',
    country: 'PT',
    mapsUrl: 'https://maps.google.com/?q=MDS+Dentaclinic',
  },
  // [PLACEHOLDER: horário real]
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
    { days: ['Saturday'], opens: '09:00', closes: '13:00' },
  ],
  health: {
    ersRegistration: '[PLACEHOLDER: registo ERS]',
    establishmentRegistry: '[PLACEHOLDER: registo do estabelecimento]',
    operatingLicence: '[PLACEHOLDER: licença de funcionamento]',
  },
  social: {},
};

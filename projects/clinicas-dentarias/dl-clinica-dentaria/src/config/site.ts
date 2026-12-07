import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'D & L Clínica Dentária',
  // [PLACEHOLDER: designação legal e NIF reais — stand-ins]
  legalName: 'D & L Clínica Médica Dentária',
  taxId: '210 000 000',
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description:
    'D & L Clínica Dentária em Brejos de Azeitão. Marque a sua consulta por telefone ou WhatsApp.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 212 973 520',
    mobile: '+351 912 171 379',
    whatsapp: '351912171379', // [PLACEHOLDER: confirmar que o telemóvel tem WhatsApp]
    email: 'clinicadentaria.dl@gmail.com',
  },
  address: {
    street: 'Rua de Lisboa, 387, R/C Dto.',
    postalCode: '2925-566',
    city: 'Brejos de Azeitão',
    region: 'Setúbal',
    country: 'PT',
    // [PLACEHOLDER: link da ficha no Google Maps e coordenadas]
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=D%26L+Cl%C3%ADnica+Dent%C3%A1ria+Brejos+de+Azeit%C3%A3o',
  },
  // Two entries for the same days = a lunch break.
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '13:00' },
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '15:00', closes: '19:00' },
    { days: ['Friday'], opens: '09:00', closes: '17:00' },
  ],
  // [PLACEHOLDER: números da ERS e licença — add `health` here; required before going live]
  social: {},
};

import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Salvi-Saúde',
  // [PLACEHOLDER: designação legal e NIF reais — stand-ins for the client demo]
  legalName: 'Salvi-Saúde',
  taxId: '210 000 000',
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description:
    'Salvi-Saúde, clínica médica e dentária na Amora. Marque a sua consulta pelo telefone ou WhatsApp.',
  businessType: 'MedicalClinic',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 212 255 231',
    mobile: '+351 933 796 989',
    whatsapp: '351933796989',
    email: 'rececao.salvi.saude@gmail.com',
  },
  address: {
    street: 'R. Joaquim Garcia Belo 1',
    postalCode: '2845-567',
    city: 'Amora',
    region: 'Setúbal',
    country: 'PT',
    mapsUrl:
      'https://www.google.com/maps/place/Salvi+Sa%C3%BAde+-+Cl%C3%ADnica+M%C3%A9dica+e+Dent%C3%A1ria/@38.623474,-9.12963,17.75z/data=!4m6!3m5!1s0xd194a73d40414cb:0x1ce71ca7a0adf7cc!8m2!3d38.6235595!4d-9.1287809!16s%2Fg%2F1tghfdv0',
    // Coordinates of the Google Maps listing: drive the embedded map and the structured data.
    latitude: 38.6235595,
    longitude: -9.1287809,
  },
  // [PLACEHOLDER: horário — these are the template's example hours]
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
    instagram:
      'https://www.instagram.com/explore/locations/1025008547/salvi-saude-clinica-medica-e-dentaria/',
  },
};

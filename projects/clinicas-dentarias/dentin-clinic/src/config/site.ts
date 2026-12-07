import type { SiteConfig } from './types';

/**
 * The business behind this site: the single source of truth for name, contacts, address and
 * hours. Header, footer, contact page, privacy policy, page titles, sitemap and structured data
 * (Google) all read from here. Fill it from docs/brief.md; never invent data.
 */
export const site: SiteConfig = {
  name: 'Dentin Clinic',
  // [PLACEHOLDER: designação legal e NIF]
  legalName: 'Dentin Clinic',
  taxId: '000 000 000',
  url: 'https://www.example.pt' /* [PLACEHOLDER: domínio] */,
  description: 'Dentin Clinic, clínica dentária em Azeitão. Marque por telefone ou WhatsApp.',
  businessType: 'Dentist',
  ogImage: '/og-image.png',
  contact: {
    phone: '+351 210 853 637',
    mobile: '+351 939 963 321',
    whatsapp: '351939963321', // [PLACEHOLDER: confirmar que o telemóvel tem WhatsApp]
    email: 'clinicdentin29@gmail.com',
  },
  address: {
    // [PLACEHOLDER: confirmar morada] Read from the Google Maps card for "Dentin Clinic".
    street: 'Rua de São Gonçalo, 171, loja 4',
    postalCode: '2925-524',
    city: 'Azeitão', // [PLACEHOLDER: confirmar localidade]
    region: 'Setúbal',
    country: 'PT',
    // [PLACEHOLDER: link da ficha no Google Maps e coordenadas]
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dentin+Clinic+Azeit%C3%A3o',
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
  // [PLACEHOLDER: números da ERS e licença — add `health` here; required before going live]
  social: {
    instagram: 'https://www.instagram.com/dentinclinicazeitao/',
    facebook: 'https://www.facebook.com/Dentinclinic/',
  },
};

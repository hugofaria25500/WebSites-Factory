// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// Source: the clinic's own "Os nossos serviços" social media post.
export const serviceCategories = ['general', 'surgery', 'diagnostics', 'facial'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'operativeDentistry', slug: 'dentisteria', category: 'general' },
  { id: 'endodontics', slug: 'endodontia', category: 'general' },
  { id: 'pediatricDentistry', slug: 'odontopediatria', category: 'general' },
  { id: 'oralSurgery', slug: 'cirurgia-oral', category: 'surgery' },
  { id: 'implantology', slug: 'implantologia', category: 'surgery' },
  { id: 'orthodontics', slug: 'ortodontia', category: 'surgery' },
  { id: 'panoramicXray', slug: 'ortopantomografia', category: 'diagnostics' },
  { id: 'clinicalTests', slug: 'analises-clinicas', category: 'diagnostics' },
  { id: 'hyaluronicAcid', slug: 'acido-hialuronico', category: 'facial' },
  { id: 'botulinumToxin', slug: 'toxina-botulinica', category: 'facial' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('endodontics')` → "/servicos/endodontia". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

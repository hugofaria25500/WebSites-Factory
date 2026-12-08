// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// [PLACEHOLDER: confirmar serviços] From the Medicare network and Fada do Dente listings.
export const serviceCategories = ['health', 'rehabilitation', 'aesthetics'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'endodontics', slug: 'endodontia', category: 'health' },
  { id: 'periodontology', slug: 'periodontologia', category: 'health' },
  { id: 'oralSurgery', slug: 'cirurgia-oral', category: 'health' },
  { id: 'paediatricDentistry', slug: 'odontopediatria', category: 'health' },
  { id: 'implantology', slug: 'implantologia', category: 'rehabilitation' },
  { id: 'prosthodontics', slug: 'prostodontia', category: 'rehabilitation' },
  { id: 'orthodontics', slug: 'ortodontia', category: 'aesthetics' },
  { id: 'aestheticDentistry', slug: 'estetica-dentaria', category: 'aesthetics' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('endodontics')` → "/servicos/endodontia". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

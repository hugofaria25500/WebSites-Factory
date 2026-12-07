// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// Source: the list given by the owner.
export const serviceCategories = ['general', 'rehabilitation'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'hygiene', slug: 'higiene-oral', category: 'general' },
  { id: 'operativeDentistry', slug: 'dentisteria', category: 'general' },
  { id: 'endodontics', slug: 'endodontia', category: 'general' },
  { id: 'pediatricDentistry', slug: 'odontopediatria', category: 'general' },
  { id: 'oralSurgery', slug: 'cirurgia-oral', category: 'rehabilitation' },
  { id: 'implantology', slug: 'implantologia', category: 'rehabilitation' },
  { id: 'prosthodontics', slug: 'prostodontia', category: 'rehabilitation' },
  { id: 'orthodontics', slug: 'ortodontia', category: 'rehabilitation' },
  { id: 'occlusion', slug: 'oclusao', category: 'rehabilitation' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('endodontics')` → "/servicos/endodontia". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

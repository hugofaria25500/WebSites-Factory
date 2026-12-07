// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// Source: the clinic's opening flyer (confirm the list with the client, see docs/brief.md).
export const serviceCategories = ['prevention', 'treatment', 'rehabilitation'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'preventiveDentistry', slug: 'medicina-dentaria-preventiva', category: 'prevention' },
  { id: 'pediatricDentistry', slug: 'odontopediatria', category: 'prevention' },
  { id: 'sportsDentistry', slug: 'medicina-dentaria-desportiva', category: 'prevention' },
  { id: 'operativeDentistry', slug: 'dentisteria-operatoria', category: 'treatment' },
  { id: 'endodontics', slug: 'endodontia', category: 'treatment' },
  { id: 'periodontology', slug: 'periodontologia', category: 'treatment' },
  { id: 'occlusion', slug: 'oclusao', category: 'treatment' },
  { id: 'implantology', slug: 'implantologia', category: 'rehabilitation' },
  { id: 'oralRehabilitation', slug: 'reabilitacao-oral', category: 'rehabilitation' },
  { id: 'aesthetics', slug: 'estetica-dentaria', category: 'rehabilitation' },
  { id: 'orthodontics', slug: 'ortodontia', category: 'rehabilitation' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('endodontics')` → "/servicos/endodontia". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

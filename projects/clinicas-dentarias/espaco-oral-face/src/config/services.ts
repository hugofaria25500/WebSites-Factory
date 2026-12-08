// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// The list comes from the clinic’s previous website (Especialidades and Serviços).
export const serviceCategories = ['dental', 'face', 'technology'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'operativeDentistry', slug: 'dentisteria', category: 'dental' },
  { id: 'cosmeticDentistry', slug: 'dentisteria-estetica', category: 'dental' },
  { id: 'implantology', slug: 'implantologia', category: 'dental' },
  { id: 'orthodontics', slug: 'ortodontia', category: 'dental' },
  { id: 'endodontics', slug: 'endodontia', category: 'dental' },
  { id: 'paediatricDentistry', slug: 'odontopediatria', category: 'dental' },
  { id: 'prosthodontics', slug: 'prostodontia', category: 'dental' },
  { id: 'facialHarmonization', slug: 'harmonizacao-facial', category: 'face' },
  { id: 'imaging', slug: 'imagiologia', category: 'technology' },
  { id: 'intraoralScan', slug: 'digitalizacao-3d', category: 'technology' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('endodontics')` → "/servicos/endodontia". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

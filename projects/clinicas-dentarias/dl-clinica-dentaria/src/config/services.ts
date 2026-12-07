// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// Source: the clinic's "Especialidades" text. [PLACEHOLDER: it arrived cut off — confirm the full list]
export const serviceCategories = ['surgery', 'rehabilitation'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'implantology', slug: 'implantes-dentarios', category: 'surgery' },
  { id: 'oralSurgery', slug: 'cirurgia-oral', category: 'surgery' },
  { id: 'orthodontics', slug: 'ortodontia', category: 'rehabilitation' },
  { id: 'dentalProsthesis', slug: 'proteses-dentarias', category: 'rehabilitation' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('orthodontics')` → "/servicos/ortodontia". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

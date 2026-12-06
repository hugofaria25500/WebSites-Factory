// Structure of the services: id (names the i18n keys) and URL slug. No icons or browser APIs
// here: the build reads this file to put every service page in sitemap.xml.
export const serviceConfigs = [
  { id: 'consultation', slug: 'consulta' },
  { id: 'treatment', slug: 'tratamento' },
  { id: 'followUp', slug: 'acompanhamento' },
] as const;

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('treatment')` → "/servicos/tratamento". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

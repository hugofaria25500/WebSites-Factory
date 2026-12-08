// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// [PLACEHOLDER: confirmar serviços] Dentistry and prostheses from the owner and a public listing;
// the 'health' ones are only associated with the clinic by third-party records.
export const serviceCategories = ['dental', 'prosthesis', 'health'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'generalDentistry', slug: 'medicina-dentaria', category: 'dental' },
  { id: 'hygiene', slug: 'higiene-oral', category: 'dental' },
  { id: 'operativeDentistry', slug: 'dentisteria', category: 'dental' },
  { id: 'endodontics', slug: 'endodontia', category: 'dental' },
  { id: 'periodontology', slug: 'periodontologia', category: 'dental' },
  { id: 'oralSurgery', slug: 'cirurgia-oral', category: 'dental' },
  { id: 'dentalProsthesis', slug: 'proteses-dentarias', category: 'prosthesis' },
  { id: 'clinicalTests', slug: 'analises-clinicas', category: 'health' },
  { id: 'electrocardiogram', slug: 'eletrocardiograma', category: 'health' },
  { id: 'physiotherapy', slug: 'fisioterapia', category: 'health' },
  { id: 'psychology', slug: 'psicologia', category: 'health' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('endodontics')` → "/servicos/endodontia". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

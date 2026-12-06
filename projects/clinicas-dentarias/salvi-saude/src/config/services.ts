// Structure of the services: id (names the i18n keys), URL slug and category. No icons or
// browser APIs here: the build reads this file to put every service page in sitemap.xml.
// Source: the clinic's storefront signage (confirm the list with the client, see docs/brief.md).
export const serviceCategories = ['medicine', 'dental', 'wellness', 'diagnostics'] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceConfigs = [
  { id: 'generalPractice', slug: 'clinica-geral', category: 'medicine' },
  { id: 'internalMedicine', slug: 'medicina-interna', category: 'medicine' },
  { id: 'geriatrics', slug: 'geriatria', category: 'medicine' },
  { id: 'pediatrics', slug: 'pediatria', category: 'medicine' },
  { id: 'gynecology', slug: 'ginecologia-obstetricia', category: 'medicine' },
  { id: 'dermatology', slug: 'dermatologia', category: 'medicine' },
  { id: 'psychiatry', slug: 'psiquiatria', category: 'medicine' },
  { id: 'dentalMedicine', slug: 'medicina-dentaria', category: 'dental' },
  { id: 'orthodontics', slug: 'ortodontia', category: 'dental' },
  { id: 'implantology', slug: 'implantologia', category: 'dental' },
  { id: 'psychology', slug: 'psicologia', category: 'wellness' },
  { id: 'childbirthPrep', slug: 'preparacao-para-o-parto', category: 'wellness' },
  { id: 'speechTherapy', slug: 'terapia-da-fala', category: 'wellness' },
  { id: 'podiatry', slug: 'podologia', category: 'wellness' },
  { id: 'dietetics', slug: 'dietetica', category: 'wellness' },
  { id: 'massage', slug: 'massagem', category: 'wellness' },
  { id: 'clinicalAnalyses', slug: 'analises-clinicas', category: 'diagnostics' },
] as const satisfies readonly { id: string; slug: string; category: ServiceCategory }[];

export type ServiceId = (typeof serviceConfigs)[number]['id'];

/** Path of a service page: `servicePath('pediatrics')` → "/servicos/pediatria". */
export function servicePath(id: ServiceId): string {
  return `/servicos/${serviceConfigs.find((service) => service.id === id)?.slug ?? ''}`;
}

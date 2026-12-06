// Insurers, health subsystems and other agreements the business really holds. Never list one
// it doesn't. Source: the clinic's storefront ("Acordos da clínica"); confirm with the client.
// Text lives in i18n: agreements:items.<id>.name and .conditions.
// None? Remove the `agreements` page from src/config/pages.ts, the router and the footer.
export const agreementIds = [
  'medis',
  'advanceCare',
  'allianz',
  'saudePrime',
  'adse',
  'liberty',
  'zurich',
  'interPasse',
] as const;

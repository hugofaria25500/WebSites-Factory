// Real testimonials only, published with the client's permission. Never invent them.
// Text lives in i18n: home:testimonials.items.<id>.
// No testimonials (or not allowed in the niche, e.g. dentists: see the niche playbook)? Make the
// list empty — `[]` — and the section disappears from the home page.
const ids = ['first', 'second', 'third'] as const;

export type TestimonialId = (typeof ids)[number];

export const testimonialIds: readonly TestimonialId[] = ids;

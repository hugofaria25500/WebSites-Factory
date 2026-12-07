// Real testimonials only, published with the client's permission. Never invent them.
// Text lives in i18n: home:testimonials.items.<id>.
// No testimonials (or not allowed in the niche, e.g. dentists: see the niche playbook)? Make the
// list empty — `[]` — and the section disappears from the home page.
export type TestimonialId = 'first' | 'second' | 'third';

// Empty: patient testimonials are restricted in health advertising.
export const testimonialIds: readonly TestimonialId[] = [];

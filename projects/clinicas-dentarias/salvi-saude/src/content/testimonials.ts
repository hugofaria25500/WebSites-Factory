// Real testimonials only, published with the client's permission. Never invent them.
// Text lives in i18n: home:testimonials.items.<id>.
// EMPTY on purpose: health advertising rules restrict patient testimonials (see the niche
// playbook, Legal). Add ids here only after the rules are checked and real texts are in i18n;
// an empty list hides the section.
export type TestimonialId = 'first' | 'second' | 'third';

export const testimonialIds: readonly TestimonialId[] = [];

// Google reviews shown on the home page. Only REAL reviews, copied as written by the author.
// The text lives in i18n: home:reviews.items.<id> (quote, author, when). Add an id here and its
// text in both languages. An empty list hides the section.
// Health advertising rules limit patient testimonials: check the niche playbook (Legal) first.
export type ReviewId = 'first' | 'second' | 'third';

export const reviews: readonly { id: ReviewId; rating: 1 | 2 | 3 | 4 | 5 }[] = [
  { id: 'first', rating: 5 },
  { id: 'second', rating: 5 },
  { id: 'third', rating: 5 },
];

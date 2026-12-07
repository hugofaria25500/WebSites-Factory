import { type PlaceResponse, toSnapshot } from './google-reviews';

const fetchedAt = new Date('2026-12-07T10:00:00Z');

const place: PlaceResponse = {
  rating: 4.7,
  userRatingCount: 88,
  googleMapsUri: 'https://maps.google.com/?cid=1',
  reviews: [
    {
      rating: 5,
      text: { text: ' Excelente atendimento. ' },
      relativePublishTimeDescription: 'há 2 meses',
      authorAttribution: { displayName: 'Ana' },
    },
    { rating: 2, text: { text: 'Demorou muito.' } },
    { rating: 5 },
    { rating: 4, originalText: { text: 'Bom serviço.' } },
  ],
};

describe('toSnapshot', () => {
  it('keeps the overall rating, count and link from Google', () => {
    const snapshot = toSnapshot(place, { minRating: 4, fetchedAt });

    expect(snapshot).toMatchObject({
      rating: 4.7,
      count: 88,
      url: 'https://maps.google.com/?cid=1',
      fetchedAt: '2026-12-07T10:00:00.000Z',
    });
  });

  it('keeps only reviews with text and enough stars, trimmed', () => {
    const snapshot = toSnapshot(place, { minRating: 4, fetchedAt });

    expect(snapshot.reviews.map((review) => review.text)).toEqual([
      'Excelente atendimento.',
      'Bom serviço.',
    ]);
    expect(snapshot.reviews[0]).toMatchObject({ author: 'Ana', when: 'há 2 meses', rating: 5 });
  });

  it('returns an empty snapshot for a place without reviews', () => {
    const snapshot = toSnapshot({}, { minRating: 4, fetchedAt });

    expect(snapshot).toMatchObject({ rating: null, count: null, url: '', reviews: [] });
  });
});

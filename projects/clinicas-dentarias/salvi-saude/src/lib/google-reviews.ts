// Google reviews as the site stores them. Pure code, shared by the browser and by
// scripts/fetch-google-reviews.ts (which runs in Node), so no browser APIs here.

export type GoogleReview = {
  id: string;
  /** 1–5 stars. */
  rating: number;
  /** The review text, in the language the author wrote it. */
  text: string;
  author: string;
  /** Relative date as Google shows it: "há 2 meses". */
  when: string;
};

/** What src/content/google-reviews.json holds. */
export type GoogleReviewsSnapshot = {
  /** ISO date of the last fetch. Google allows caching its content for 30 days at most. */
  fetchedAt: string | null;
  rating: number | null;
  count: number | null;
  /** Link to the place on Google Maps. */
  url: string;
  reviews: GoogleReview[];
};

/** The part of a Places API (New) place that we ask for. */
export type PlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    relativePublishTimeDescription?: string;
    authorAttribution?: { displayName?: string };
  }[];
};

/**
 * Turns a Places API response into the stored snapshot. Keeps only reviews with text and at
 * least `minRating` stars; the overall rating and count are Google's, untouched.
 */
export function toSnapshot(
  place: PlaceResponse,
  options: { minRating: number; fetchedAt: Date },
): GoogleReviewsSnapshot {
  const reviews = (place.reviews ?? []).flatMap((review, index) => {
    const text = (review.text?.text ?? review.originalText?.text ?? '').trim();
    const rating = review.rating ?? 0;
    if (!text || rating < options.minRating) return [];
    return [
      {
        id: `review-${index + 1}`,
        rating,
        text,
        author: review.authorAttribution?.displayName ?? '',
        when: review.relativePublishTimeDescription ?? '',
      },
    ];
  });
  return {
    fetchedAt: options.fetchedAt.toISOString(),
    rating: place.rating ?? null,
    count: place.userRatingCount ?? null,
    url: place.googleMapsUri ?? '',
    reviews,
  };
}

import type { GoogleReviewsSnapshot } from '@/lib/google-reviews';
import snapshot from './google-reviews.json';

/**
 * Google rating and reviews, saved by `pnpm reviews:fetch` (ADR 0001). Empty until the script runs;
 * the reviews section stays hidden while there are no reviews.
 */
export const googleReviews: GoogleReviewsSnapshot = snapshot;

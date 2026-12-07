// Fetches the clinic's Google rating and reviews from the Places API (New) and saves them in
// src/content/google-reviews.json, which the site reads. Runs on your computer, never in the
// browser or in CI, so the API key stays out of the site and out of git.
//
//   pnpm reviews:find "Salvi-Saúde Amora"   → lists matching places and their ids
//   pnpm reviews:fetch                      → writes src/content/google-reviews.json
//   pnpm reviews:fetch --min-rating 4       → keep reviews with 4+ stars (default 4)
//
// Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in .env (see .env.example, ADR 0001).
import { existsSync, writeFileSync } from 'node:fs';
import { type PlaceResponse, toSnapshot } from '../src/lib/google-reviews.ts';

const PLACES_API = 'https://places.googleapis.com/v1';
const OUTPUT = new URL('../src/content/google-reviews.json', import.meta.url);
const DEFAULT_MIN_RATING = 4;

function readEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name}. Copy .env.example to .env and fill it (see ADR 0001).`);
  }
  return value;
}

function flag(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? undefined : process.argv[index + 1];
}

async function callPlaces<T>(path: string, init: RequestInit, fieldMask: string): Promise<T> {
  const response = await fetch(`${PLACES_API}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': readEnv('GOOGLE_PLACES_API_KEY'),
      'X-Goog-FieldMask': fieldMask,
    },
  });
  if (!response.ok) {
    // The body explains the cause (key restricted, API not enabled, billing off...). It never
    // contains the key.
    throw new Error(`Places API answered ${response.status}: ${await response.text()}`);
  }
  return (await response.json()) as T;
}

async function findPlaces(query: string): Promise<void> {
  const result = await callPlaces<{
    places?: { id: string; displayName?: { text: string }; formattedAddress?: string }[];
  }>(
    '/places:searchText',
    {
      method: 'POST',
      body: JSON.stringify({ textQuery: query, languageCode: 'pt-PT', regionCode: 'PT' }),
    },
    'places.id,places.displayName,places.formattedAddress',
  );
  if (!result.places?.length) {
    console.log('No place found. Try the name plus the town, as on Google Maps.');
    return;
  }
  for (const place of result.places) {
    console.log(`${place.id}  ${place.displayName?.text ?? ''}  ${place.formattedAddress ?? ''}`);
  }
  console.log('\nPut the id of your clinic in .env as GOOGLE_PLACE_ID.');
}

async function fetchReviews(): Promise<void> {
  const placeId = flag('place-id') ?? readEnv('GOOGLE_PLACE_ID');
  const minRating = Number(flag('min-rating') ?? DEFAULT_MIN_RATING);
  const place = await callPlaces<PlaceResponse>(
    `/places/${encodeURIComponent(placeId)}?languageCode=pt-PT`,
    { method: 'GET' },
    'rating,userRatingCount,googleMapsUri,reviews',
  );
  const snapshot = toSnapshot(place, { minRating, fetchedAt: new Date() });
  writeFileSync(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log(
    `Saved ${snapshot.reviews.length} review(s) (${minRating}+ stars). Google rating ` +
      `${snapshot.rating ?? '?'} from ${snapshot.count ?? '?'} reviews. Rebuild the site to publish.`,
  );
}

if (existsSync('.env')) process.loadEnvFile('.env');
const query = flag('find');
await (query ? findPlaces(query) : fetchReviews());

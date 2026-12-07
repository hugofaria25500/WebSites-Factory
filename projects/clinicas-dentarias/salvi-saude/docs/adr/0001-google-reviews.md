# ADR 0001 — Google reviews through a local script

- **Status:** Superseded by [0003](0003-google-reviews-link.md)
- **Date:** 2026-12-07

## Context
The owner wants the clinic's Google rating and reviews on the home page. The site is a static
frontend with no backend ([ADR 0007](/docs/adr/0007-website-template.md)). Copying reviews by hand
is slow and goes stale. The Places API (New) returns the rating, the review count and up to five
reviews, but needs an API key.

## Options considered
### Option A — A script on the owner's computer, saved to a file
- ✅ The key never reaches the site, CI or git (`.env` is ignored)
- ✅ No third-party request when a visitor opens the site: privacy policy and CSP stay as they are
- ✅ No new dependency (Node's `fetch`)
- ❌ Reviews update only when the script runs and the site is rebuilt

### Option B — Call the API from the visitor's browser
- ✅ Always fresh
- ❌ The key is visible in the code; every visit costs quota and sends data to Google

### Option C — A paid review widget
- ✅ No code
- ❌ Third-party script and cookies, monthly fee, less control over the design

## Decision
We choose **A**. `pnpm reviews:find "<name and town>"` finds the place id; `pnpm reviews:fetch`
writes `src/content/google-reviews.json`; the reviews section reads that file and stays hidden
while it is empty. Only reviews with 4+ stars and text are kept (`--min-rating` changes it).

## Consequences
- Google's terms limit how long its content may be cached (30 days at the time of writing:
  **check the current terms**). Run `pnpm reviews:fetch` and redeploy at least that often. The file
  records `fetchedAt`.
- Keep the "Google" source label and the link to the place next to the reviews.
- Showing only the best reviews is a selection: the health advertising rules for patient
  testimonials (niche playbook, Legal) must be checked with the client before launch.
- The owner creates the API key in Google Cloud (Places API (New) enabled, billing on) and
  restricts it to that API. The key is never shared with the assistant or committed.

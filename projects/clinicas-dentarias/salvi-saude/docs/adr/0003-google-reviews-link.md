# ADR 0003 — Link to Google reviews, no review cards

- **Status:** Accepted
- **Date:** 2026-12-07
- **Supersedes:** [0001](0001-google-reviews.md)

## Context
ADR 0001 showed Google reviews as cards, fetched with a Places API key. Setting up a Google Cloud
project, billing and a key for every client is too much work for a small site. Showing only
positive reviews also risks breaking the health advertising rules (ERS, Ordem dos Médicos Dentistas).

## Decision
No review cards, no script, no API key. The contact block has a "Ver avaliações no Google" button
that opens the clinic's Google listing (`site.address.mapsUrl`). The visitor sees every real,
current review on Google itself. If a client asks for cards later, ADR 0001 in git history
describes the local-script approach.

## Consequences
- No third-party request, cookie or key; privacy policy and CSP stay as they are.
- `mapsUrl` should be the exact listing link from Google Maps: ask the client for it.

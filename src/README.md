# TikTok Ads – Frontend Assignment

This project was built for the Frontend Developer Intern assignment at SoluLab.
The focus is on frontend reasoning, OAuth-based flows, conditional validation,
and handling real-world API error scenarios.

## Highlights

- OAuth-style TikTok Ads account connection.
- Single-page ad creation form.
- Conditional music selection logic.
- Auto-correcting validation errors.
- Clear, user-friendly error handling.

## API & OAuth

The app uses asynchronous API calls (`validateMusicId`, `submitAd`) to simulate
OAuth-protected endpoints. An access token is generated on connection and required
for ad submission. Authorization, validation, and geo-restriction errors are handled
gracefully in the UI.

## Validation Rules

- Campaign name (min 3 characters).
- Ad text & CTA required.
- Music required for Conversions objective.
- “No Music” disabled for Conversions.

## Assumptions

- TikTok Ads APIs are mocked due to access limitations.
- Music ID validation is deterministic for demonstration.
- Focus is on frontend logic and UX.

## Run the project

- npm install
- npm run dev

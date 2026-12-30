# First Canopy Event Rentals

A one-page, forest-green/ivory/gold website with an animated miniature event designer and transparent launch estimates. Built for a Tulalip member-owned business starting with tents, tables and chairs.

## Mobile-first app experience

Explore is the default browser and installed-app entry, with a roomy browse/inspiration surface. Build opens the calculator workspace. The Explore / Build / Collection / Saved bottom navigation stays visible and usable during Build, with the live estimate/request action above it. The workspace scrolls naturally rather than trapping controls in a short independently scrolling panel. Guest choices immediately arrange suggested rentals; individual quantities remain adjustable. Device-local saved plans contain rental selections only.

The scoped web manifest and service worker support offline planning after an initial online visit. There is no Get the app promotion button. An explicit `?app=1` link remains available for entering Build directly. Actual installation on physical iOS/Android devices has not been verified. Offline planning never sends requests or confirms reservations.

Compact branding uses the approved canopy symbol with readable live text. The full stacked logo is kept large in the footer; small decorative placements and app icons use the symbol rather than squeezing the full logo.

**Repository:** https://github.com/cloudkicker-mac-mini/first-canopy

**GitHub Pages preview:** https://cloudkicker-mac-mini.github.io/first-canopy/

## Run and verify

Node 20+ and Python 3 are sufficient. There are no production npm dependencies.

```sh
npm test
npm run build
npm start
```

Open http://localhost:4173 for local development. `npm run build` creates the static `dist/` site. The GitHub Actions workflow tests, builds and publishes that directory to GitHub Pages after a push to `main`.

## Business settings

- `config.js`: monitored reservation inbox. It is intentionally empty until the owner supplies a business destination. The static website does not submit data to a server; even with email configured it opens a draft that the visitor must send.
- `model.js`: single source of proposed rates, presets, quantities, seating suggestions and price calculation.
- `assets/logo-green-gold.png`: supplied logo concept.
- `assets/logo-mark.png`: responsive symbol-only derivative; `.webp` is used in the header.
- `assets/logo-horizontal-black.png`: horizontal brand-library variation with a larger descriptor, not the compact live-text header.
- `manifest.webmanifest`, `sw.js`, `mobile.js`, `plan-store.js`: app launch, offline shell, mobile studio and private local selection storage. The build fingerprints the complete runtime graph and generates the cache release automatically; do not deploy unbuilt source files.
- `assets/hero-gathering.webp`: generated illustrative setting, not a photo of a completed job.

## Reservation behavior

The event builder creates an estimate, not a stock hold or confirmed reservation. It offers shareable rental selections and downloadable/printable plans. Customer form details are not stored in localStorage or encoded into share URLs. The request form validates contact/date/location and prepares a downloadable packet. Until an inbox is configured, nothing is sent. With one configured, the visitor can open a prepared email draft; the website never claims email delivery or booking confirmation.

No payment processing, inventory calendar, customer database or backend is included. No payment or deposit should be requested from this preview until actual inventory, operating readiness and business terms are approved.

## Research and launch plan

- [Market research and proposed pricing](docs/MARKET-RESEARCH.md)
- [30/90-day business launch plan](docs/BUSINESS-LAUNCH-PLAN.md)
- [Asset provenance](docs/ASSETS.md)
- [Acceptance criteria](SPEC.md)
- [Mobile redesign decisions and cache diagnosis](docs/REDESIGN-DECISIONS.md)
- [Verification results](docs/VERIFICATION.md)

The public preview is not evidence of an approved price list, inventory ownership, insurance, certification, Tribal endorsement or completed installations. The live page must keep proposed pricing and request-only status clear. Owner approval and actual operational checks are required before converting the preview into a live booking channel.

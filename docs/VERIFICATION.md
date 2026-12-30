# Verification — December 29, 2026

## Local checks

- `npm test`: 9/9 tests pass, covering default/itemized pricing, round-table and placement rates, empty orders, separately quoted delivery, exact preset totals, selection-only share roundtrips, bounded query input, seating warnings and local calendar dates.
- `npm run build`: passes; static output is in `dist/` with relative asset and module paths for the GitHub Pages project subpath.
- JavaScript syntax check: passes.
- Desktop Chrome and 390px mobile Chrome checked with Playwright. Eleven functional browser checks pass, with no page errors or failed asset requests.
- Default estimate $630; 56-guest round-table selection $1,212; placement raises it to $1,331; switching to separately quoted delivery removes the $95 allowance and clearly requires a delivery quote.
- Day/dusk, scene scale, quantity controls and reduced-motion behavior work. Mobile document has no horizontal overflow.
- Valid contact/date/location form downloads a packet with real line breaks and explicitly states NOT SENT / NOT RESERVED. Contact fields are not persisted or included in share links. Past dates are rejected.

## Independent review

A separate reviewer ran tests/build and inspected runtime behavior. Two findings were resolved: a fit-success message at the 144-seat banquet-table limit, and occasion choices lacking visible differentiation. The revised scene has visible wedding/community details and a cap-aware fit message. Maximum quantities at 120% zoom fit the expanded scene framing.

Reviewer approved the corrected implementation with no remaining functional blockers. Approved logo appears prominently in both header and footer. The white tent roof is solid by default; Peek inside explicitly switches to a labeled cutaway view.

## Known launch limitations

Reservation inbox is not configured. This is a request-planning preview, not a real inventory/booking/payment system. No customer submission is delivered by the site. Rates and inventory remain proposed, not approved or confirmed. The generated hero and illustrative scene styling are not proof of past work or promises of additional rental products.

## Publication

Deployment target: https://cloudkicker-mac-mini.github.io/first-canopy/

Source: https://github.com/cloudkicker-mac-mini/first-canopy

Initial deployment succeeded and the public page passed eleven browser-flow checks. The mobile revision is verified below.

## Mobile-first PWA revision

- 13/13 unit tests pass, including private selection-only saved plans, malformed/bounded storage, state validation and project-relative manifest/icon configuration.
- Phone studio tested at 390×844: live scene and persistent request action remain visible while controls scroll independently. A 320px narrow viewport has no horizontal overflow.
- Quick guest chips immediately adjust chairs, tables and suggested canopy; per-item changes immediately update the scene and estimate. The default mobile cutaway is explicitly labeled; the white roof remains available.
- Project-subpath test at `/first-canopy/`: manifest start/scope and all square app icons resolve; service worker installs and controls the correct path. Offline reload successfully opens the studio and calculator after shell caching.
- Cache inspection contains only allowlisted public app-shell resources. Saved plans contain normalized choices and timestamps, no customer form fields. Requests remain unsent drafts.
- Independent reviewer approved mobile behavior, request handoff/focus restoration, saved-plan privacy, scoped caching, manifest/icons and offline reload. Physical iOS/Android home-screen installation is not verified.
- First deployed version `7503f61` passed the original eleven functional browser checks on the public URL. The mobile/PWA revision is being published separately after these local checks.

## Published mobile revision — verified

- Runtime commit: `1f5d95728578a33ab26a9df9f14e4aebea9eb418`.
- [GitHub Pages workflow](https://github.com/cloudkicker-mac-mini/first-canopy/actions/runs/52664366822): completed successfully.
- [Public mobile studio](https://cloudkicker-mac-mini.github.io/first-canopy/?app=1): reachable; manifest HTTP200.
- Twelve browser checks passed against the public URL, including real service-worker control, offline reload and calculation, immediate guest-chip arrangement, request handoff, private saved plans and no JavaScript errors.
- Public browser-check timestamp: 2026-12-30T02:39:35.638Z.
- Responsive header and studio screenshots are retained in `docs/screenshots/`.
- Reservation destination is still unconfigured. Pricing/inventory require owner approval before live booking. Physical iOS/Android installation remains unverified.

## Scene-first redesign and mixed-cache correction

Supersedes the earlier visual approval after Anthony's actual phone screenshot exposed a release mismatch and an inadequate creative direction.

- Built release: `dc2f2bb28cb2`; all 13 unit tests pass.
- Twelve mobile/PWA checks pass against the fingerprinted build, including saved-selection privacy, request handoff and offline calculation.
- Ten seeded-cache upgrade checks pass: reproduce the broken prior-CSS header, upgrade without clearing browser storage, verify one fingerprinted module/style graph, preserve unrelated local state, render a bounded logo, then reload the latest functional scene offline. No missing deployed assets.
- Chrome DevTools MCP inspected actual DOM snapshot, console and network. At390px: header76px, mark56×42px at y16.5px; no horizontal overflow and no console warnings/errors. All runtime requests returned200 with matching release fingerprints.
- Independent Playwright WebKit27.2 review at320px,390px and1440px found no overflow or runtime errors and approved the materially different scene-first direction. Guest/occasion choices, saved selections and request handoff were exercised. This is engine testing, not physical Safari installation.
- Final illustration contrast, caption-state and secondary-label readability were corrected. The phone opening screenshot and built PWA report are retained here.
- Rates remain proposed and stock unverified. Reservation delivery remains unconnected; the site truthfully exports an unsent request draft.

Publication: runtime commit `0dd252b94cf025bf71aac1a2ffc3bb5308b446f5`, [successful GitHub Pages run](https://github.com/cloudkicker-mac-mini/first-canopy/actions/runs/52666687716). Public HTML confirms release `dc2f2bb28cb2`; all twelve mobile/PWA checks also pass against the public site, with no JavaScript errors. Physical-device installation remains unverified.

## Explore / Build navigation revision

- Release `634d2441ee2e`:13 unit tests,16 built mobile/PWA checks and10 seeded-cache upgrade checks pass.
- Explore is the normal and standalone entry, including a legacy installed `?app=1` launch. Explicit `?view=build` remains a direct calculator link. No Get app node or installation promotion remains.
- Persistent dock passes real hit-testing during Build. Its top equals the estimate/request bar's bottom at320×568 and390×700/844; no overlap. Explore/Build retain choices; Collection, Saved, history and keyboard flows work.
- Chrome DevTools MCP measured the prior control panel at94.6px high and hidden dock. New workspace uses ordinary document scrolling, with a540px natural-content panel at320px, not a forced tiny scroll box. Snapshot/console/network checked.
- Independent WebKit review approved320×568,390×700 and390×844. Sticky estimate-jump underlap was corrected: Chrome geometry now places its title25px below the sticky tabs at320px.
- Open-air selections stay open-air when guest count changes. Saved plans remain selection-only; offline estimates and unsent request behavior remain intact. Physical-device installation remains unverified.

Published runtime `8d1d1bd75f007e090a87d164b365f774d9b50ed3`; [Pages run52668387617 succeeded](https://github.com/cloudkicker-mac-mini/first-canopy/actions/runs/52668387617). Public HTML confirms release634d2441ee2e. All16 mobile/PWA checks pass against the public URL at2026-12-30T03:08:39.614Z, with no JavaScript errors.

## Final customer-facing mockup

Scope clarified by Anthony: update the GitHub preview as a finished-looking website using firstcanopyrental.com / hello@firstcanopyrental.com. This is not production domain/mail/business activation. Internal launch-planning/proposed-inventory messages are removed; ordinary estimate and written-quote language remains.

Release bdf9bd886cfe:16 unit tests and6 quote-flow browser checks pass. Independent WebKit320/390 copy/layout/privacy review approved; mailto subject/body percent-encoding corrected. The quote demonstration includes the full plan and notes without a forced download, with Copy/Save/Open-email fallbacks. The external email-app launch was stubbed for browser QA; no email was sent and no booking was made.

GitHub preview update succeeded: runtime f5011b0e9c46a17fa36db733c7a493e3c0145b04, [Pages run52673311929](https://github.com/cloudkicker-mac-mini/first-canopy/actions/runs/52673311929). Public HTML confirms bdf9bd886cfe and chosen contact identity.16 PWA checks and6 quote-demonstration browser checks also pass against the public preview. No external email was sent.

## Product collection and procurement — December29,2026
16/16 unit tests,16/16 phone/offline checks and6/6quote-flow checks passed locally. Chrome DevTools inspected actual390px Collection DOM, screenshot, console and image/script network requests: no JS errors or missing referenced product assets. Independent WebKit320px gallery/keyboard-focus check passed; Chrome320/390/1440 no horizontal overflow. Real-device installation not tested. Independent research review verified exact CELINA model/warranty and procurement arithmetic; product-photo provenance and unverified commercial-use rights documented.

## Modern frame and default linens — December29,2026
22 unit tests,16 mobile/offline checks,6 quote-flow checks,10 targeted linen-browser checks and10 seeded cached-upgrade checks pass locally. Targeted checks verify defaultwhite covers/separate40charge,forestactualSVGdrapes,baretogglefees,roundrate,saved/share/offline/requeststate. Chrome DevTools390 screenshot/DOM/console/network inspected;noerrors/missingassets. Mobile320/390visualgallery+8postgable/2plane roof checked. Finalrelease ca4d1e414f27 includes scopedbutton-onlycolorstateupdate.

Independent review approved: WebKit320dockhit/white/ivory/black/forest/bare/roundprice/share/emailcarrythrough andsixgalleryviews;math5759goods/8709–9459allowances/682dresseddefault/738placementverified. No blockers.

## Tent-first equipment planner — December 29, 2026
Guests are integrated into Equipment; Total remains the estimate breakdown. Canopy selection fills suggested guests/chairs/tables. Integrated guest changes retain the selected tent. Larger-event requests collect expected count, preserve notes, and explain that the selected subtotal is not the full-event quote. No email sent. 22 unit tests and 16 updated mobile/PWA checks pass. WebKit 320/390/1440 verifies two-tab keyboard/tap navigation, all canopy sizes/open air, guest-to-furniture matching, saved selections, custom-quote handoff and no horizontal overflow. Navigation height remains 69px; scene begins at69px; bottom navigation remains usable. WebKit390 also exercises offline tent selection. Chrome DevTools390 DOM/screenshot/console/network inspected. Physical-device installation not tested.

## Shared tent/furniture footprint — December 29, 2026
Reproduced 56 guests / 10 banquet tables spilling past tent posts in Chrome DevTools. Replaced independent table grid with shared footprint-aware layout, consistent projected furniture geometry and an explicit unshown-item/custom-layout warning. Quote quantities are never silently removed. 27 unit tests pass, including all supported table counts and chair extremes across both shapes and all tent choices (1,400 geometry combinations). 16 PWA checks pass; WebKit320/390 exercises the exact reported plan, six tent/table combinations, roof/dusk/zoom, overflow warning and unchanged pricing. Footprint is conceptual, not engineered seating/egress approval.

## Continuous rental flow and Saved — December 29, 2026
Equipment primary action opens detailed Estimate; Estimate primary action opens Start my rental inside Build. Four required fields: name, email, date, venue/address+city. Request preparation uses the existing email-app handoff, not a live booking API. Receipt and Saved never claim delivered/received/confirmed. Autosave upserts one rental record with normalized selections, draft/details/request-ready progress, and optional numeric custom guest count. No contact data, notes or mailto payload enter storage. Saved is a nonmodal full-page app destination with the bottom dock usable. Legacy records migrate as drafts; unknown server-like status values normalize to draft.
29 unit tests and16 updated PWA checks pass. WebKit320/390 exercises Equipment→Estimate→Details→prepared receipt→Saved, empty-form validation, unchanged URL, itemized mailto body, saved status after reload, resume without stored contacts, bottom-nav hit testing and no horizontal overflow. External email launch stubbed; no email sent. Custom120-guest request preserves count and quote scope after reload without saving notes. Footprint regression checks pass again at320/390 including exact56-chair/10-table scene and overfill warnings. Chrome DevTools390 inspects the actual details view, DOM, console, network and screenshot. Physical-device install not tested.

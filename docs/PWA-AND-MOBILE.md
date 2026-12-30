# Mobile-first event planner

Owner steering, December 29, 2026: most leads will come from phones. The primary planning experience must feel immediate, visual, and enjoyable on a phone. Desktop remains supported. A small version of the desktop form is not sufficient.

## Product requirements

- Scene-first studio with selected rentals visible while thumb-friendly controls are adjusted.
- Persistent proposed estimate and reservation-request action; tabs/sheets rather than a long control wall above the scene.
- Native-feeling transitions without delayed price updates, inaccessible gesture-only controls, audio or forced motion.
- Actual approved canopy symbol plus readable live typography for compact headers. The full stacked logo is not to be squeezed into a tiny header or used as a text-heavy app icon.
- Saved rental selections, safe share links, and an installed launch that opens the studio. Never persist contact form details.
- Install support that reflects browser capabilities. Safari instructions are not a native install prompt or proof of completed installation.
- Offline shell and planning after an initial online visit. Offline estimates and exports remain drafts, not sent inquiries or stock holds.

## Implementation references

- [Manifest start URL](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/start_url): relative start and scope must resolve under the GitHub Pages project path, not the account root.
- [Manifest scope](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/scope): keep navigation inside this application.
- [Installation UX](https://web.dev/learn/pwa/installation-prompt): use the browser prompt when available and accurate manual instructions where necessary.
- [Service workers](https://web.dev/learn/pwa/service-workers): offline support starts after registration and shell caching; a first-ever offline visit cannot load an uncached app.

## Verification boundary

Browser emulation can verify mobile viewport behavior, manifest resolution, service-worker control, offline reload and local interactions. It does not prove installation on a physical iPhone or Android device. Report that distinction clearly.

## Atomic release updates

The build fingerprints the runtime graph, including CSS, every ES module and referenced images. New HTML cannot reuse a prior release's stylesheet URL. The worker installs the complete public shell with HTTP-cache bypass before activation, retains recent shells for existing tabs, and falls back to its own paired HTML offline. User form values are never cached. A controlled test seeds the actual old-CSS/new-HTML failure, then upgrades online and reloads offline; this is separate from clean-browser testing.


## Explore / Build revision

Explore is the normal browser and standalone entry. Build is an explicit calculator destination; the dock remains visible and interactive, with the live estimate/request action above it. The old fixed scene + independently scrolling controls arrangement left only about94.6px for controls at320×568 and hid the dock. Replace that constraint with a naturally scrolling workspace, not smaller typography or shorter touch targets. No Get app action is shown. Direct Build links remain intentional deep links, not the manifest default.

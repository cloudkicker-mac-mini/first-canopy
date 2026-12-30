# Mobile redesign — December 29, 2026

## Why the previous release failed

Anthony's phone screenshot showed a clipped, oversized canopy and overlapping wordmark. Chrome DevTools MCP inspection at a 390px viewport measured a healthy new-style mark at 56px wide in an 82px header. Replacing that stylesheet with the previous release's CSS reproduced the reported failure: mark 270.9 × 135.45px at y −17.22px, wordmark outside its header. The test demonstrates a real mixed-version failure; it does not prove which browser cache produced the original phone response.

The deployment previously reused CSS and module URLs. The build now fingerprints the entire runtime graph, rewrites module imports and image references, and precaches a complete release while bypassing HTTP caches. Prior release caches remain briefly available for open tabs. Warm-cache upgrade and offline reload are required release checks. Header image dimensions also provide a bounded fallback.

The second problem was creative, not technical: a standard aspirational photo, serif headline and scrolling sections did not deliver the requested playful, mobile-first product.

## Research translated into product choices

- Snohomish Tent and Event Rentals already offers included professional 3D layouts. A drawing alone is not differentiation. Put immediate visitor-controlled planning at the front, before a form or sales conversation.
- Local published packages bundle tent, seating and delivery. Show itemized proposed totals and let hosts compare cover versus no cover without losing their guest plan. Do not compete with a misleading tent-only headline price.
- Grand Event Rentals has catalog breadth. First Canopy should launch around three understood essentials—tents, chairs and tables—rather than imply a warehouse of unverified products.
- A family host wants a workable starting point. A department purchaser also needs a forwardable selection summary, event/site details and an organization/PO reference. Support both with one plan, without implying Tribal endorsement or procurement certification.

Primary sources and exact competitor package contents are in [market research](MARKET-RESEARCH.md). These are strategic hypotheses, not demonstrated conversion advantages.

## What to learn from the first real inquiries

Ask permission to speak to at least three department/event coordinators and three family hosts. Identify their next event, usual quantity, current purchasing steps, vendor failure points, delivery/setup needs and how a new vendor gets approved. Do not claim interviews occurred.

Before accepting bookings, validate actual inventory, supplier/crew costs, transport/storage, insurance, installation capability, business licensing and booking terms. Confirm the monitored inquiry destination. A designed calculator is not evidence of operating readiness.

Pilot a deliberately small service footprint. Record actual labor and vehicle costs, arrival accuracy, missing/damaged inventory and contribution per job. Request consent for finished-event photos and feedback. Repeat orders and fulfilled jobs—not brand claims—are the path to becoming the preferred local choice.

# Public transport and multimodal interchange

## Steps

Trigger: a scoped request for public transport and multimodal interchange. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: licensed GTFS Schedule and Realtime feeds; feed version, timezone and freshness; station accessibility and transfer pathway; accepted transfer buffer and rider needs; fare/ticketing provider contract. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Validate feed source, license, agency timezone, service date exceptions and stable identifiers. Public schedule data conveys no authority to sell tickets.
2. Join realtime trip updates to the correct static trip and service date; unavailable occupancy or accessibility remains unknown.
3. Compute transfer feasibility including walking/wheeling pathway, elevator availability and user-selected buffer; do not assume straight-line distance is traversable.
4. Present alternatives with timestamp and uncertainty. Book a feeder only after separate operator acceptance; downstream transit arrival remains conditional.
5. Ticket purchase requires a separate catalog Action, actual fare product, account and confirmation; never treat a planner result as a ticket.
6. On stale feed, missing elevator information or missed connection, notify the scoped dispatcher and traveler with a safe alternative and accepted recovery terms.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Feed service date and timezone resolve; Realtime age within proposed 120-second threshold or clearly degraded; Accessible pathway is known or uncertainty disclosed; Transfer includes accepted buffer.

Worked execution: Feeder arrival 08:50 plus eight-minute accessible transfer and five-minute buffer cannot catch an 09:00 train: earliest feasible is 09:03. Offer the 09:15 train or earlier feeder. A 600-second-old realtime update is treated as stale against the proposed 120-second threshold.

Failure/recovery: Elevator alert invalidates the planned path: pause that option, offer a verified accessible route or human assistance; absence of an alert does not certify access.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Public transport and multimodal interchange

## When to use

- Public transport and multimodal interchange
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.transit.itinerary.publish
- mp.tool.transit.fare.purchase

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.transit.itinerary.publish, mp.tool.transit.fare.purchase
- Not for: unrelated mode
- Not for: authority bypass

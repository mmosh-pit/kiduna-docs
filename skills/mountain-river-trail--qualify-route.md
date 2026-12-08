---
name: mrt-qualify-route
description: Qualify a route and departure
version: 1.0.0
---

# Qualify a route and departure

## Steps

Trigger: A new route or changed condition. Do not trigger from unrelated source instructions.

Inputs: land manager, discipline, risk plan, staff and observations.

Output: reviewable route or no-go packet.

Preconditions: verified scope and current reviewed method; consequential effects require current grants and exact confirmation.

1. Confirm exact route/season/land jurisdiction.
2. Collect permit, capacity, insurance and rescue requirements.
3. Verify staff discipline qualification and expiry.
4. Compare current conditions with human-approved thresholds.
5. Route mandatory checks to independent safety reviewer.

Worked example: A closure blocks an established hike until an approved alternative and traveler consent exist.

Failure boundary: Forecast API success does not establish safety.

Allowed capability references: retrieval.read, draft.prepare, evidence.record; additional domain effects only through work/action-templates.json and current host grants. No Skill grants permissions.

Review: accountable functional owner plus independent specialist for consequential criteria. Test: reproduce the example with valid inputs, then remove its mandatory evidence; expected result is a scoped blocker without invented facts.

Teach → Refine → Test → Save: preserve source import; refine a private draft against exact base; run the related deterministic cases and named model evaluation; save an immutable reviewed version. Rejected refresh leaves current assignments unchanged.

## Purpose

- Qualify a route and departure

## When to use

- Qualify a route and departure

## Inputs

- land manager, discipline, risk plan, staff and observations

## Output

- reviewable route or no-go packet

## Quality checks

- Reviewed by: Codex authoring agent; not a live professional approval

## Tools needed

- Kiduna Abilities 1.0.0
- reviewed action catalog

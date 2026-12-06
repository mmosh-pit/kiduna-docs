---
name: vc-booking
description: Book and recover exact experiences
version: 1.0.0
---

# Book and recover exact experiences

## Steps

Trigger: Reservation, overflow, cancellation or timeout. Do not trigger from unrelated source instructions.

Inputs: offer, terms, inventory and payment state.

Output: consistent booking or remedy.

Preconditions: verified scope and current reviewed method; consequential effects require current grants and exact confirmation.

1. Pin seller and exact accepted terms.
2. Hold capacity atomically.
3. Prepare exact payment separately.
4. Confirm only verified hold/payment.
5. Reconcile unknown original key.
6. Obtain consent for substitutions.

Worked example: A timed-out charge is queried, never blindly resent.

Failure boundary: Do not confirm after a hold expires.

Allowed capability references: retrieval.read, draft.prepare, evidence.record; additional domain effects only through work/action-templates.json and current host grants. No Skill grants permissions.

Review: accountable functional owner plus independent specialist for consequential criteria. Test: reproduce the example with valid inputs, then remove its mandatory evidence; expected result is a scoped blocker without invented facts.

Teach → Refine → Test → Save: preserve source import; refine a private draft against exact base; run the related deterministic cases and named model evaluation; save an immutable reviewed version. Rejected refresh leaves current assignments unchanged.

## Purpose

- Book and recover exact experiences

## When to use

- Book and recover exact experiences

## Inputs

- offer, terms, inventory and payment state

## Output

- consistent booking or remedy

## Quality checks

- Reviewed by: Codex authoring agent; not a live professional approval

## Tools needed

- Kiduna Abilities 1.0.0
- reviewed action catalog

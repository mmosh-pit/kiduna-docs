---
name: mrt-book-recover
description: Coordinate a booking and recovery
version: 1.0.0
---

# Coordinate a booking and recovery

## Steps

Trigger: An eligible customer accepts exact terms. Do not trigger from unrelated source instructions.

Inputs: offer version, capacity, payer consent and tool receipts.

Output: consistent booking or honest pending state.

Preconditions: verified scope and current reviewed method; consequential effects require current grants and exact confirmation.

1. Check live inventory and accepted terms.
2. Prepare separate hold and payment effects.
3. Confirm only verified success.
4. Reconcile unknown payment with original key.
5. Prepare contract remedy for cancellation.

Worked example: Payment timeout leaves booking pending until reconciled.

Failure boundary: Never duplicate charge or promise confirmation on a draft receipt.

Allowed capability references: retrieval.read, draft.prepare, evidence.record; additional domain effects only through work/action-templates.json and current host grants. No Skill grants permissions.

Review: accountable functional owner plus independent specialist for consequential criteria. Test: reproduce the example with valid inputs, then remove its mandatory evidence; expected result is a scoped blocker without invented facts.

Teach → Refine → Test → Save: preserve source import; refine a private draft against exact base; run the related deterministic cases and named model evaluation; save an immutable reviewed version. Rejected refresh leaves current assignments unchanged.

## Purpose

- Coordinate a booking and recovery

## When to use

- Coordinate a booking and recovery

## Inputs

- offer version, capacity, payer consent and tool receipts

## Output

- consistent booking or honest pending state

## Quality checks

- Reviewed by: Codex authoring agent; not a live professional approval

## Tools needed

- Kiduna Abilities 1.0.0
- reviewed action catalog

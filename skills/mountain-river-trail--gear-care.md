---
name: mrt-gear-care
description: Manage equipment custody and faults
version: 1.0.0
---

# Manage equipment custody and faults

## Steps

Trigger: Rental request or reported defect. Do not trigger from unrelated source instructions.

Inputs: asset status, fit needs, reservation and procedure.

Output: custody record or quarantine proposal.

Preconditions: verified scope and current reviewed method; consequential effects require current grants and exact confirmation.

1. Verify model and qualified inspection.
2. Reserve exact asset with expiry.
3. Record handover condition and instructions.
4. Inspect return and route fault to service.
5. Require qualified release before reuse.

Worked example: A damaged helmet is unavailable even if inventory count is positive.

Failure boundary: No model-generated repair instructions replace manufacturer guidance.

Allowed capability references: retrieval.read, draft.prepare, evidence.record; additional domain effects only through work/action-templates.json and current host grants. No Skill grants permissions.

Review: accountable functional owner plus independent specialist for consequential criteria. Test: reproduce the example with valid inputs, then remove its mandatory evidence; expected result is a scoped blocker without invented facts.

Teach → Refine → Test → Save: preserve source import; refine a private draft against exact base; run the related deterministic cases and named model evaluation; save an immutable reviewed version. Rejected refresh leaves current assignments unchanged.

## Purpose

- Manage equipment custody and faults

## When to use

- Manage equipment custody and faults

## Inputs

- asset status, fit needs, reservation and procedure

## Output

- custody record or quarantine proposal

## Quality checks

- Reviewed by: Codex authoring agent; not a live professional approval

## Tools needed

- Kiduna Abilities 1.0.0
- reviewed action catalog

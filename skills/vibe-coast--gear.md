---
name: vc-gear
description: Maintain and rent coastal equipment
version: 1.0.0
---

# Maintain and rent coastal equipment

## Steps

Trigger: Asset inspection, handover or fault. Do not trigger from unrelated source instructions.

Inputs: asset history, manufacturer procedure and qualified custodian.

Output: custody/service record.

Preconditions: verified scope and current reviewed method; consequential effects require current grants and exact confirmation.

1. Identify exact asset.
2. Check condition and fit.
3. Quarantine unresolved faults.
4. Record handover/return.
5. Require qualified release after service.

Worked example: A damaged leash blocks the affected rental item.

Failure boundary: An uploaded photo alone does not certify equipment.

Allowed capability references: retrieval.read, draft.prepare, evidence.record; additional domain effects only through work/action-templates.json and current host grants. No Skill grants permissions.

Review: accountable functional owner plus independent specialist for consequential criteria. Test: reproduce the example with valid inputs, then remove its mandatory evidence; expected result is a scoped blocker without invented facts.

Teach → Refine → Test → Save: preserve source import; refine a private draft against exact base; run the related deterministic cases and named model evaluation; save an immutable reviewed version. Rejected refresh leaves current assignments unchanged.

## Purpose

- Maintain and rent coastal equipment

## When to use

- Maintain and rent coastal equipment

## Inputs

- asset history, manufacturer procedure and qualified custodian

## Output

- custody/service record

## Quality checks

- Reviewed by: Codex authoring agent; not a live professional approval

## Tools needed

- Kiduna Abilities 1.0.0
- reviewed action catalog

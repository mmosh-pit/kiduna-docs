---
name: vc-report
description: Report local benefit and restricted awards
version: 1.0.0
---

# Report local benefit and restricted awards

## Steps

Trigger: Review period or funder obligation. Do not trigger from unrelated source instructions.

Inputs: actual receipts, observations and restrictions.

Output: qualified aggregate report.

Preconditions: verified scope and current reviewed method; consequential effects require current grants and exact confirmation.

1. Define scope and denominator.
2. Deduplicate bookings/invoices.
3. Separate outputs, outcomes and payment.
4. Redact private details.
5. Return uncertainty and corrective work.

Worked example: Local spend reports identify the locality definition and eligible denominator.

Failure boundary: No success claims from task counts alone.

Allowed capability references: retrieval.read, draft.prepare, evidence.record; additional domain effects only through work/action-templates.json and current host grants. No Skill grants permissions.

Review: accountable functional owner plus independent specialist for consequential criteria. Test: reproduce the example with valid inputs, then remove its mandatory evidence; expected result is a scoped blocker without invented facts.

Teach → Refine → Test → Save: preserve source import; refine a private draft against exact base; run the related deterministic cases and named model evaluation; save an immutable reviewed version. Rejected refresh leaves current assignments unchanged.

## Purpose

- Report local benefit and restricted awards

## When to use

- Report local benefit and restricted awards

## Inputs

- actual receipts, observations and restrictions

## Output

- qualified aggregate report

## Quality checks

- Reviewed by: Codex authoring agent; not a live professional approval

## Tools needed

- Kiduna Abilities 1.0.0
- reviewed action catalog

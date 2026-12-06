---
name: mrt-grounded-answer
description: Answer with scoped evidence
version: 1.0.0
---

# Answer with scoped evidence

## Steps

Trigger: A factual or policy question. Do not trigger from unrelated source instructions.

Inputs: permitted claims, sources and current policy status.

Output: cited answer with uncertainty.

Preconditions: verified scope and current reviewed method; consequential effects require current grants and exact confirmation.

1. Filter sources by scope and purpose.
2. Compare date, jurisdiction and claim status.
3. Use authoritative services for live operational facts.
4. Show disagreement and resolution owner.

Worked example: Year 2 economics answer corrects the report arithmetic.

Failure boundary: Do not state proposed charter as adopted.

Allowed capability references: retrieval.read, draft.prepare, evidence.record; additional domain effects only through work/action-templates.json and current host grants. No Skill grants permissions.

Review: accountable functional owner plus independent specialist for consequential criteria. Test: reproduce the example with valid inputs, then remove its mandatory evidence; expected result is a scoped blocker without invented facts.

Teach → Refine → Test → Save: preserve source import; refine a private draft against exact base; run the related deterministic cases and named model evaluation; save an immutable reviewed version. Rejected refresh leaves current assignments unchanged.

## Purpose

- Answer with scoped evidence

## When to use

- Answer with scoped evidence

## Inputs

- permitted claims, sources and current policy status

## Output

- cited answer with uncertainty

## Quality checks

- Reviewed by: Codex authoring agent; not a live professional approval

## Tools needed

- Kiduna Abilities 1.0.0
- reviewed action catalog

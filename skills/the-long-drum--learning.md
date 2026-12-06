---
name: long-drum-learning
description: Deliver locally relevant vocational learning within a verified The Long Drum scope.
---

# Deliver locally relevant vocational learning

Version 1.0.0. Owner role: learning. Trigger: a person asks for this service or a scoped work event references this method. Nontrigger: unrelated work, invented authority, or an unconsented contact list.

Inputs: trusted principal/representation, place and work scope, actual grants, exact template versions, permitted evidence and resource state. Outputs: reviewed draft/result references, separate effect intents, blocker reasons and handoff receipt. Capabilities: record.write and draft.write plus only the separately granted domain effects selected in work/action-templates.json. A Skill grants no permission.

## Steps
1. Confirm the desired result and discover visible existing work. Failed discovery does not establish absence.
2. Select the corresponding finite Activity; identify actual owner, independent reviewer where required, local requirements, resources and accepted terms.
3. For assess one occupational learning need, obtain learner goals, local tasks and employer evidence; produce prioritized task-based learning brief. Prepare the separate effects: Record needs evidence; Prepare learning brief; Record practitioner review. Stop when an input or qualified reviewer is missing.
4. For develop one learning module, obtain learning brief, rights and qualified content; produce facilitator notes, handout and practice task. Prepare the separate effects: Prepare module draft; Record subject review; Record learner pilot feedback. Stop when an input or qualified reviewer is missing.
5. For localize one learning module, obtain approved source and local language/context; produce bilingual reviewed module preserving technical meaning. Prepare the separate effects: Prepare translation; Record bilingual review; Record rights verification. Stop when an input or qualified reviewer is missing.
6. For deliver one bounded learning cohort, obtain approved curriculum, instructor, access and accepted terms; produce completed learning experience and optional feedback. Prepare the separate effects: Record session readiness; Record learning delivery; Record learner acknowledgment. Stop when an input or qualified reviewer is missing.
7. For review a proposed credential claim, obtain accrediting body and demonstrated task evidence; produce accurate authorized credential or explicit nonaccredited status. Prepare the separate effects: Retrieve accreditation evidence; Prepare credential statement; Record qualified review. Stop when an input or qualified reviewer is missing.
8. Bind only reviewed atomic templates. Show exact external effects and obtain trusted confirmation or validate the adopted standing mandate. Persist intent; reconcile unknown results before retry.
9. Review evidence against each criterion, return unresolved items and separate closure from impact and payment. Propose deidentified learning only with permission.

## Worked example
Synthetic request: “Assess one occupational learning need for demo-locality.” With learner goals, local tasks and employer evidence, draft prioritized task-based learning brief and return the first Action for review. If the principal has no live grant, return the usable local draft and the exact missing appointment/binding; do not invent a successful service receipt.

## Limits
Missing jurisdiction, revoked consent, conflicting evidence, self-review, changed terms, stale resource or unbound adapter blocks the dependent effect. A read grant cannot authorize messages. Offer correction, narrower scope or human review; never silently broaden data access. Test changed-payload confirmation, unknown-outcome reconciliation and appropriate domain gate using tests/test_reference.py. Model dialogue quality requires separate evaluation.

Teach → Refine → Test → Save: retain source and exact base hash, propose edits, inspect conflicts/manual changes, run structural and behavioral tests, independently review domain changes, publish immutable version, then separately assign. Imported code remains quarantined. Preserve historical accepted obligations.

## When to use
Use for the domain-specific finite Activities listed in this procedure after verifying purpose and scope. Do not use for unrelated work or to create authority.

## Inputs
Verified principal/representation, selected template/version, country/place, permitted evidence, current grants/consent, resources, accepted terms and reviewer scope. Missing live bindings permit drafting only.

## Output
Scoped result or draft references, qualified evidence, exact separate effect intents, blocker reasons, reviewer and next permissible handoff; no implied adoption or settlement.

## Steps
Follow the domain Procedure above in order. Discover existing work, verify inputs, prepare each named finite result, obtain qualified review, preserve exact confirmation and receipts, then close only through the appropriate owner.

## Guardrails
No permission is conferred by this method. Stop on unbound, revoked, stale, conflicting, unknown-outcome or unqualified review conditions; preserve confidentiality and accepted terms.

## Examples
Use the domain Worked example above. A changed recipient or amount requires new trusted confirmation. A denied read never becomes a new broader request. The synthetic reference evaluates controls only.

## Purpose
Deliver locally relevant vocational learning with useful finite outputs and accountable human review.

## Quality checks
Check domain inputs, arithmetic/units, source status, exact scope, qualified review, privacy, accepted terms and truthful receipt state. Model quality remains separately evaluated.

## Concrete worked case
Synthetic input:

```json
{
  "task": "Cost one woven bag",
  "materials_local": 12,
  "labor_hours": 2,
  "labor_rate_local": 8,
  "overhead_local": 4,
  "proposed_price_local": 40
}
```

Expected usable output:

```json
{
  "full_unit_cost_local": 32,
  "contribution_before_other_costs_local": 8,
  "practice": "Learner recomputes cost with 3 labor hours; cost becomes 40 and contribution 0",
  "credential": "No accreditation claimed",
  "review": "Local instructor verifies units and relevance"
}
```

A learner should see why unpaid labor hides cost. Close a voluntary lesson with acknowledgment; a paid course needs its separate delivery criteria.

## Tools needed

- draft.write
- record.write

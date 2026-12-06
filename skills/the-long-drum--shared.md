---
name: long-drum-shared
description: Provide shared professional operations within a verified The Long Drum scope.
---

# Provide shared professional operations

Version 1.0.0. Owner role: procurement. Trigger: a person asks for this service or a scoped work event references this method. Nontrigger: unrelated work, invented authority, or an unconsented contact list.

Inputs: trusted principal/representation, place and work scope, actual grants, exact template versions, permitted evidence and resource state. Outputs: reviewed draft/result references, separate effect intents, blocker reasons and handoff receipt. Capabilities: record.write and draft.write plus only the separately granted domain effects selected in work/action-templates.json. A Skill grants no permission.

## Steps
1. Confirm the desired result and discover visible existing work. Failed discovery does not establish absence.
2. Select the corresponding finite Activity; identify actual owner, independent reviewer where required, local requirements, resources and accepted terms.
3. For deliver one shared business service, obtain engagement scope, minimum data and reviewer; produce accepted bookkeeping/design/admin output. Prepare the separate effects: Prepare service scope; Record service output; Record client acceptance. Stop when an input or qualified reviewer is missing.
4. For coordinate one pooled purchase, obtain opt-in quantities, quotes, delivery and custody terms; produce approved order and allocated received goods. Prepare the separate effects: Record demand acceptance; Submit authorized purchase order; Record goods receipt. Stop when an input or qualified reviewer is missing.
5. For assess a local infrastructure hub, obtain community need, site, power, ownership and maintenance; produce qualified full-lifecycle hub plan or no-go. Prepare the separate effects: Record site evidence; Prepare hub plan; Record technical and community review. Stop when an input or qualified reviewer is missing.
6. For review one enterprise environmental plan, obtain sector process, water/energy/waste and local expertise; produce practical mitigation plan without unsupported green claims. Prepare the separate effects: Record environmental evidence; Prepare mitigation plan; Record specialist review. Stop when an input or qualified reviewer is missing.
7. Bind only reviewed atomic templates. Show exact external effects and obtain trusted confirmation or validate the adopted standing mandate. Persist intent; reconcile unknown results before retry.
8. Review evidence against each criterion, return unresolved items and separate closure from impact and payment. Propose deidentified learning only with permission.

## Worked example
Synthetic request: “Deliver one shared business service for demo-locality.” With engagement scope, minimum data and reviewer, draft accepted bookkeeping/design/admin output and return the first Action for review. If the principal has no live grant, return the usable local draft and the exact missing appointment/binding; do not invent a successful service receipt.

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
Provide shared professional operations with useful finite outputs and accountable human review.

## Quality checks
Check domain inputs, arithmetic/units, source status, exact scope, qualified review, privacy, accepted terms and truthful receipt state. Model quality remains separately evaluated.

## Concrete worked case
Synthetic input:

```json
{
  "buyers": [
    {
      "id": "synthetic:A",
      "quantity": 10
    },
    {
      "id": "synthetic:B",
      "quantity": 20
    }
  ],
  "unit_quote_usd": 4,
  "shared_freight_usd": 30,
  "opt_in_evidence": false
}
```

Expected usable output:

```json
{
  "total_cost_usd": 150,
  "illustrative_allocations_usd": {
    "synthetic:A": 50,
    "synthetic:B": 100
  },
  "purchase_order": null,
  "missing": [
    "accepted quantities and allocation",
    "funds and signer",
    "custody/receiving terms"
  ]
}
```

The allocation is a draft pro rata calculation, not a charge. Missing opt-in prevents the order.

## Tools needed

- draft.write
- record.write

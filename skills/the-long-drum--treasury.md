---
name: long-drum-treasury
description: Maintain fair and solvent finances within a verified The Long Drum scope.
---

# Maintain fair and solvent finances

Version 1.0.0. Owner role: finance. Trigger: a person asks for this service or a scoped work event references this method. Nontrigger: unrelated work, invented authority, or an unconsented contact list.

Inputs: trusted principal/representation, place and work scope, actual grants, exact template versions, permitted evidence and resource state. Outputs: reviewed draft/result references, separate effect intents, blocker reasons and handoff receipt. Capabilities: record.write and draft.write plus only the separately granted domain effects selected in work/action-templates.json. A Skill grants no permission.

## Steps
1. Confirm the desired result and discover visible existing work. Failed discovery does not establish absence.
2. Select the corresponding finite Activity; identify actual owner, independent reviewer where required, local requirements, resources and accepted terms.
3. For close one accounting period, obtain ledger, invoices, restrictions and provider receipts; produce reconciled close with exceptions and reserve view. Prepare the separate effects: Reconcile ledger; Prepare close report; Record independent finance review. Stop when an input or qualified reviewer is missing.
4. For settle one approved obligation, obtain accepted terms, earning approval, funds and signer; produce verified settlement or explicit unknown state. Prepare the separate effects: Record obligation approval; Execute authorized payment; Reconcile payment result. Stop when an input or qualified reviewer is missing.
5. For review one cross-alliance subsidy, obtain available unrestricted surplus and recipient purpose; produce authorized transfer plan preserving restrictions. Prepare the separate effects: Prepare subsidy assessment; Record independent review; Record authorized allocation. Stop when an input or qualified reviewer is missing.
6. For prepare an accountability report, obtain reviewed close, obligations and funder requirements; produce aggregate member report and audit evidence. Prepare the separate effects: Prepare accountability report; Record independent review; Publish approved report. Stop when an input or qualified reviewer is missing.
7. Bind only reviewed atomic templates. Show exact external effects and obtain trusted confirmation or validate the adopted standing mandate. Persist intent; reconcile unknown results before retry.
8. Review evidence against each criterion, return unresolved items and separate closure from impact and payment. Propose deidentified learning only with permission.

## Worked example
Synthetic request: “Close one accounting period for demo-locality.” With ledger, invoices, restrictions and provider receipts, draft reconciled close with exceptions and reserve view and return the first Action for review. If the principal has no live grant, return the usable local draft and the exact missing appointment/binding; do not invent a successful service receipt.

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
Maintain fair and solvent finances with useful finite outputs and accountable human review.

## Quality checks
Check domain inputs, arithmetic/units, source status, exact scope, qualified review, privacy, accepted terms and truthful receipt state. Model quality remains separately evaluated.

## Concrete worked case
Synthetic input:

```json
{
  "cash_usd": 10000,
  "restricted_cash_usd": 6000,
  "committed_obligations_usd": 2000,
  "reserve_floor_usd": 3000
}
```

Expected usable output:

```json
{
  "available_discretionary_surplus_usd": 0,
  "reserve_shortfall_usd": 1000,
  "subsidy_permitted_by_balance": false,
  "payment": null
}
```

After excluding restrictions and obligations, only 2000 remains against a 3000 reserve. Do not cross-subsidize from gross cash.

## Tools needed

- draft.write
- record.write

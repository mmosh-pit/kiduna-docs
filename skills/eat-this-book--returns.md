---
name: returns
version: 1.0.0
description: Reconcile returns, damage and stock disposition
---

# Reconcile returns, damage and stock disposition

Trigger: Returned books or distributor debit. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: returns operator and finance reviewer.

Input contract: work/case-schemas/returns.input.json. Output contract: work/case-schemas/returns.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Match return authorization, original sale/edition/lot and contract window. Deduplicate provider return ID and cumulative units; never refund more than original sold quantity.

2. Human inspects copies and classifies resalable, damaged or disputed; quarantine uncertain stock. Record evidence and approved pulp/recycle disposition separately.

3. Calculate channel refund at original net sale price, not list price. Reverse royalty basis consistently with contract and reconcile reserve release/shortfall.

4. Finance reviewer checks debit, inventory and royalty adjustment. Credit/refund requires authorized signer; method produces reconciliation only.

## Output
Complete synthetic worked case

Input values:

```json
{
  "return_id": "R-1",
  "sold_units": 100,
  "prior_returned": 0,
  "return_units": 10,
  "resalable": 8,
  "damaged": 2,
  "original_net_unit_usd": 8.1,
  "royalty_rate": 0.15
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "refund_candidate_usd": 81.0,
  "royalty_basis_reversal_usd": 81.0,
  "royalty_adjustment_usd": -12.15,
  "inventory_good_delta": 8,
  "quarantine_delta": 2,
  "financial_effect": "proposal-only"
}
```

The accountable human performs the actual editorial/physical service; qualified independent returns operator and finance reviewer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:returns, project:river, reviewer-rin and owner-sam; review must bind operation returns, Domain Economics, artifact digest and evidence:synthetic:returns.

## Limits
Duplicate R-1 returns the same reviewed local artifact only if permissions remain current; changed units under R-1 conflicts. Eleven cumulative returns against ten sold is denied.

Acceptance: Original channel economics retained; Physical condition is attributable human claim. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Reconcile returns, damage and stock disposition.

## When to use
Returned books or distributor debit.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Original channel economics retained; Physical condition is attributable human claim.

## Tools needed
Declared Tool: etb.tool.returns; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "return_id": "R-1",
    "sold_units": 100,
    "prior_returned": 0,
    "return_units": 10,
    "resalable": 8,
    "damaged": 2,
    "original_net_unit_usd": 8.1,
    "royalty_rate": 0.15
  },
  "output": {
    "refund_candidate_usd": 81.0,
    "royalty_basis_reversal_usd": 81.0,
    "royalty_adjustment_usd": -12.15,
    "inventory_good_delta": 8,
    "quarantine_delta": 2,
    "financial_effect": "proposal-only",
    "return_identity": {
      "return_id": "R-1",
      "source_sale_id": "SALE-100",
      "accepted_terms_id": "accepted:sale-100"
    },
    "input_basis": {
      "return_id": "R-1",
      "sold_units": 100,
      "prior_returned": 0,
      "return_units": 10,
      "resalable": 8,
      "damaged": 2,
      "original_net_unit_usd": 8.1,
      "royalty_rate": 0.15
    }
  },
  "variability": {
    "mutable_fields": [
      "return_id",
      "prior_returned",
      "return_units",
      "resalable",
      "damaged"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/returns/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

---
name: manufacture
version: 1.0.0
description: Quote and accept a finite print/POD batch
---

# Quote and accept a finite print/POD batch

Trigger: Approved print master and funded purchase proposal. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: production manager and receiving operator.

Input contract: work/case-schemas/manufacture.input.json. Output contract: work/case-schemas/manufacture.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Compare POD/short-run/offset quotes on identical trim, pages, paper, binding, quantity, freight, tax, lead time and returns. Normalize landed cost and avoid guessed supplier capacity.

2. Bind purchase proposal to final approved master checksum and quantity. Reserve funds/stock capacity separately; no purchase occurs from this method.

3. Human printer produces the batch; receiving operator counts good/damaged/missing copies, samples binding/color/page order and records lot/evidence. Quarantine defects.

4. Independent production reviewer accepts good copies, requests reprint/credit for defects, and updates inventory only through a separate receipt action with supplier evidence.

## Output
Complete synthetic worked case

Input values:

```json
{
  "edition": "E-PRINT-EN",
  "quantity": 200,
  "print_unit_usd": 3.2,
  "freight_usd": 80,
  "tax_usd": 0,
  "received_good": 194,
  "damaged": 4,
  "missing": 2
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "landed_quote_usd": 720.0,
  "landed_unit_usd": 3.6,
  "receiving_report": {
    "ordered": 200,
    "good": 194,
    "damaged": 4,
    "missing": 2,
    "quarantine": 4,
    "supplier_claim_units": 6
  },
  "inventory_candidate_units": 194,
  "purchase_executed": false
}
```

The accountable human performs the actual editorial/physical service; qualified independent production manager and receiving operator reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:manufacture, project:river, reviewer-rin and owner-sam; review must bind operation manufacture, Domain Economics, artifact digest and evidence:synthetic:manufacture.

## Limits
A received count exceeding ordered quantity needs documented overage disposition; shortage cannot be written off by the agent. Zero print capacity blocks the proposed lot.

Acceptance: Quantity balance and exact edition/master; Separate physical receiving and inventory acceptance. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Quote and accept a finite print/POD batch.

## When to use
Approved print master and funded purchase proposal.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Quantity balance and exact edition/master; Separate physical receiving and inventory acceptance.

## Tools needed
Declared Tool: etb.tool.manufacture; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "edition": "E-PRINT-EN",
    "quantity": 200,
    "print_unit_usd": 3.2,
    "freight_usd": 80,
    "tax_usd": 0,
    "received_good": 194,
    "damaged": 4,
    "missing": 2
  },
  "output": {
    "landed_quote_usd": 720.0,
    "landed_unit_usd": 3.6,
    "receiving_report": {
      "ordered": 200,
      "good": 194,
      "damaged": 4,
      "missing": 2,
      "quarantine": 4,
      "supplier_claim_units": 6
    },
    "inventory_candidate_units": 194,
    "purchase_executed": false,
    "input_basis": {
      "edition": "E-PRINT-EN",
      "quantity": 200,
      "print_unit_usd": 3.2,
      "freight_usd": 80,
      "tax_usd": 0,
      "received_good": 194,
      "damaged": 4,
      "missing": 2
    }
  },
  "variability": {
    "mutable_fields": [
      "quantity",
      "print_unit_usd",
      "freight_usd",
      "tax_usd",
      "received_good",
      "damaged",
      "missing"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/manufacture/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.


## Mandatory operation contract — revision1.1.1
Ordinary production preparation requires the complete install-pinned operation contract: exact current reproduce grant and approved master, plus both design and rights handoff receipts. A case cannot erase, substitute or partially list these obligations. Preparation, cache/read, review and owner handoff all enforce them. Failure returns a typed denial before storing an ordinary production artifact. This method does not claim to be a precontract printer-market comparison; safe precontract creator quote remains the explicit intake method, and rights containment remains correction.

Executed missing/partial/substituted requirements, wrong acceptance and same-host correction controls are in tests/test_residuals.py and examples/residual-contract-traces.json.

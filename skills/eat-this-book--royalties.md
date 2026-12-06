---
name: royalties
version: 1.0.0
description: Produce a channel-specific creator royalty statement
---

# Produce a channel-specific creator royalty statement

Trigger: Closed accounting period with source statements. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: royalty accountant and independent finance reviewer.

Input contract: work/case-schemas/royalties.input.json. Output contract: work/case-schemas/royalties.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Reconcile units, returns and actual receipts by edition/channel/currency. Exclude sales tax/pass-through shipping and restricted receipts from royalty basis only when the signed contract says so.

2. Apply exact royalty basis/rate, permitted deductions, advance recoupment and reserve terms. Never substitute list for net or silently net unrelated works.

3. Roll opening unrecouped advance, period earned royalty, recouped amount, closing advance and payable. Give creator source lines and dispute route.

4. Independent accountant reviews statement revision and account owner; payment authorization/settlement is separate and idempotent. USD accounting is not USDC settlement and KI is compute only.

## Output
Complete synthetic worked case

Input values:

```json
{
  "edition": "E-PRINT-EN",
  "list_usd": 18,
  "sold_units": 100,
  "returned_units": 10,
  "discount": 0.55,
  "distribution_fee_rate": 0.1,
  "royalty_basis": "receipts_after_distribution",
  "royalty_rate": 0.15,
  "opening_advance_usd": 80,
  "opening_payable_usd": 0
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "gross_list_sales_usd": 1800.0,
  "net_units": 90,
  "wholesale_after_returns_usd": 729.0,
  "distribution_fee_usd": 72.9,
  "royalty_basis_usd": 656.1,
  "earned_usd": 98.42,
  "recouped_usd": 80,
  "closing_advance_usd": 0,
  "closing_payable_usd": 18.42,
  "payment_status": "not-paid"
}
```

The accountable human performs the actual editorial/physical service; qualified independent royalty accountant and independent finance reviewer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:royalties, project:river, reviewer-rin and owner-sam; review must bind operation royalties, Domain Economics, artifact digest and evidence:synthetic:royalties.

## Limits
A changed royalty contract revision invalidates preparation; an unsupported currency is rejected, not relabeled USD. Missing receipt lines make the statement provisional and prevent payout.

Acceptance: Arithmetic and channel basis reproducible; No cross-title recoupment without exact contract. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Produce a channel-specific creator royalty statement.

## When to use
Closed accounting period with source statements.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Arithmetic and channel basis reproducible; No cross-title recoupment without exact contract.

## Tools needed
Declared Tool: etb.tool.royalties; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "edition": "E-PRINT-EN",
    "list_usd": 18,
    "sold_units": 100,
    "returned_units": 10,
    "discount": 0.55,
    "distribution_fee_rate": 0.1,
    "royalty_basis": "receipts_after_distribution",
    "royalty_rate": 0.15,
    "opening_advance_usd": 80,
    "opening_payable_usd": 0
  },
  "output": {
    "gross_list_sales_usd": 1800.0,
    "net_units": 90,
    "wholesale_after_returns_usd": 729.0,
    "distribution_fee_usd": 72.9,
    "royalty_basis_usd": 656.1,
    "earned_usd": 98.42,
    "recouped_usd": 80,
    "closing_advance_usd": 0.0,
    "closing_payable_usd": 18.42,
    "payment_status": "not-paid",
    "input_basis": {
      "edition": "E-PRINT-EN",
      "list_usd": 18,
      "sold_units": 100,
      "returned_units": 10,
      "discount": 0.55,
      "distribution_fee_rate": 0.1,
      "royalty_basis": "receipts_after_distribution",
      "royalty_rate": 0.15,
      "opening_advance_usd": 80,
      "opening_payable_usd": 0
    }
  },
  "variability": {
    "mutable_fields": [
      "sold_units",
      "returned_units",
      "opening_advance_usd",
      "opening_payable_usd"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/royalties/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

---
name: sale
version: 1.0.1
description: Prepare a consignment sale reconciliation
---

# Prepare a consignment sale reconciliation

## Purpose
Prepare a consignment sale reconciliation with accountable human service and a complete typed artifact.

## When to use
Trigger: Prepare a consignment sale reconciliation. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: gallery registrar and independent accountant.

## Inputs
Input contract: work/case-schemas/sale.input.json. Output contract: work/case-schemas/sale.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Confirm exact object/edition, seller title or selling agency, price/currency, commission, discount authority, term, buyer and tax treatment. Loan custody is not permission to sell; no speculative inventory purchase is assumed.

2. Prepare itemized statement distinguishing artwork gross transaction value, sales tax, DUNA fee, gallery share, artist payable, shipping and refundable deposit. Discount needs exact artist/gallery consent; insurance valuation is not sale price.

3. Human gallery operator agrees the sale and delivers only through separately authorized payment/custody/title steps. Unknown payment result is reconciled with original provider key before retry.

4. Accountant matches receipt, contract revision, title/custody evidence and agreed return/refund window. Artist receives transparent statement and dispute path; settlement does not convey copyright.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "sale_price_usd": 5000,
  "duna_rate": 0.1,
  "gallery_rate": 0.2,
  "sales_tax_usd": 400,
  "shipping_usd": 120,
  "deposit_received_usd": 1000
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "artwork_gtv_usd": 5000,
  "duna_fee_usd": 500,
  "gallery_payable_usd": 1000,
  "artist_payable_usd": 3500,
  "sales_tax_liability_usd": 400,
  "shipping_pass_through_usd": 120,
  "buyer_total_usd": 5520,
  "balance_candidate_usd": 4520,
  "title_transfer": "not-recorded",
  "copyright_transfer": false,
  "payment_executed": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent gallery registrar and independent accountant reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:sale, project:tidal, reviewer-rin and owner-sam; review must bind operation sale, Domain Economics, artifact digest and evidence:synthetic:sale.

## Limits
A changed consignment revision or title dispute blocks preparation and cached return. Proposed fee rates totaling over 100% are invalid. Refunds refer to the original sale and cumulative refunded amount; never issue a second transfer after unknown outcome.

## Quality checks
Acceptance: Gross value distinct from fee revenue/payables; Contract and exact seller/artist rights current. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.


## Historical refund worked case
Synthetic TX-1 accepted r1 pins sale5000USD, tax400, shipping120 and paid5520 with a digest. Later listing becomes6000 and future publicity rights are withdrawn. The authorized current payer still prepares a552USD partial refund using TX-1 accepted r1; body names exact terms digest, account and recipient, payment_executed=false. A new listing price never changes the refund basis. Existing refunded5000 means only520 remains, so552 is rejected. Current account owner or recipient-case revocation blocks first/replayed proposal; a rewritten snapshot with adjacent rehash fails the independent host term root. Actual return/review and payment authorization/settlement remain separate.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/sale/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_sale`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.

---
name: source-material-bids
description: Compare bounded buyer bids against lot terms for an exact permitted Source Material case.
---
# Compare bounded buyer bids against lot terms

## Purpose
Comparable bid table with gross value, fee and net proceeds. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "quantity_kg": 9800.0,
  "bids": [
    {
      "buyer_id": "buyer-1",
      "unit_cents_per_kg": 30,
      "transport_cents": 40000,
      "inspection_cents": 10000
    },
    {
      "buyer_id": "buyer-2-extra",
      "unit_cents_per_kg": 32,
      "transport_cents": 65000,
      "inspection_cents": 10000
    }
  ],
  "brokerage_basis_points": 500
}
```

## Steps
Freeze a common lot specification, quantity basis, tolerances, delivery point, quote window and title/risk transfer before soliciting comparable bids. Authorized broker checks buyers, credit, payment security, rejection rights and conflict disclosures. Compare gross material proceeds, brokerage, inspection, transport, taxes and rejection exposure separately; highest headline price may not be best net. Do not share confidential competitor bids or coordinate prohibited price fixing. Prepare a ranked comparison with nonprice exceptions; seller/buyer owners choose and sign exact terms independently. A bid match does not reserve a truck, transfer title or move money.

## Output
Comparable bid table with gross value, fee and net proceeds. Accountable role: Materials broker. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/bids.json. No generic digest substitutes for the service result.

## Worked decision
9,800kg at30cents yields294,000gross;5% brokerage14,700;40,000haul+10,000inspection leaves229,300cents seller indicative net. A32cent bid with65,000haul leaves222,920. Corrected freight must change ranking.

## Quality checks
buyer-identity-and-credit; same-spec-bid-comparison; title-transfer-terms; quote-expiry. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_bids plus alternate-input and scope controls.

## Tools needed
Capability sm.bids; methods grant no tools. Dependencies: metals, sampling. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Every nested resource
Resolve the actual lot/site/lab/destination/carrier/bid-buyer and all consolidated lots from validated inputs, including saved prepared bodies reached only by record_id. Current caller and case allowlists, tenant, owner, case and type constrain every disclosure. Capture the full nested resource identity/revision map in the prepared body. Scoped preparatory drafts may report current inactive/expired/held/revision gaps; they cannot claim administrative completeness with those gaps. Observe, independent review and closure require current nested eligibility and the exact prepared resource revisions. Wrong-case or revoked data scope denies before output or persistence. Historical accepted-order return/credit reconciliation uses immutable terms and current relevant account/payment authority; unrelated future lot listing holds/revisions do not erase its liability.

## Limits

- Use only the capabilities the kit allows: sm.bids

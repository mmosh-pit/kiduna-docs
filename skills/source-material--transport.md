---
name: source-material-transport
description: Prepare transport, waste classification and export dossier for an exact permitted Source Material case.
---
# Prepare transport, waste classification and export dossier

## Purpose
Route-specific compliance and custody handoff; no dispatch. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "carrier_id": "carrier-1",
  "origin": "US-OH",
  "destination": "US-OH",
  "transit": [],
  "classification": "undetermined",
  "shipment_kg": 9800.0,
  "export": false
}
```

## Steps
Qualified classification lead determines actual product/waste/hazard status using process knowledge and appropriate testing, applicable jurisdictions and any lawful exclusions. Confirm transport mode, carrier authorization/insurance, packaging, manifest or movement documents, destination permit/capacity and rejection contingency. Export requires origin, transit and destination rules and exact consent/agreements; Basel and RCRA scopes differ. Keep uncertain loads at the competent custodian’s direction; no AI classification or blanket worldwide permission. Record seal/weight/driver/custody and title transfer separately. Independent compliance reviewer checks exact route and lot; dispatcher releases only through actual authorized carrier workflow outside this kit.

## Output
Route-specific compliance and custody handoff; no dispatch. Accountable role: Qualified waste/transport compliance lead. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/transport.json. No generic digest substitutes for the service result.

## Worked decision
An undetermined9,800kg Ohio lot produces a classification gap, never dispatch. Corrected qualified nonhazardous-product report removes only that gap; all route/carrier/destination requirements remain. Export=true adds mandatory export consent requirement from the reviewed contract even if caller sends no evidence.

## Quality checks
qualified-waste-classification; carrier-scope-and-permits; destination-acceptance; custody-and-manifest-plan; route-jurisdiction-review. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_transport plus alternate-input and scope controls.

## Tools needed
Capability sm.transport; methods grant no tools. Dependencies: sampling, consolidation. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Every nested resource
Resolve the actual lot/site/lab/destination/carrier/bid-buyer and all consolidated lots from validated inputs, including saved prepared bodies reached only by record_id. Current caller and case allowlists, tenant, owner, case and type constrain every disclosure. Capture the full nested resource identity/revision map in the prepared body. Scoped preparatory drafts may report current inactive/expired/held/revision gaps; they cannot claim administrative completeness with those gaps. Observe, independent review and closure require current nested eligibility and the exact prepared resource revisions. Wrong-case or revoked data scope denies before output or persistence. Historical accepted-order return/credit reconciliation uses immutable terms and current relevant account/payment authority; unrelated future lot listing holds/revisions do not erase its liability.

## Limits

- Use only the capabilities the kit allows: sm.transport

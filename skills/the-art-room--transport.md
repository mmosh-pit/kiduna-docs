---
name: transport
version: 1.0.1
description: Plan packed transport, storage and custody transfer
---

# Plan packed transport, storage and custody transfer

## Purpose
Plan packed transport, storage and custody transfer with accountable human service and a complete typed artifact.

## When to use
Trigger: Plan packed transport, storage and custody transfer. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: art logistics lead, registrar and qualified carrier.

## Inputs
Input contract: work/case-schemas/transport.input.json. Output contract: work/case-schemas/transport.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Match object dimensions/weight/material risks, current condition, lender terms and approved destination. Compare consolidated ground route and dedicated handling against risk, travel time and cost; avoid unsupported carbon claims.

2. Qualified packer specifies supports, crates, orientation, handling crew and environmental/security needs. Reserve actual vehicle/storage capacity and insurance/bailment terms; customs, export and cultural-property review precede cross-border movement.

3. Human packer records sealed crate and loading condition, driver/carrier handoff and chain of custody. Receiver inspects crate and object against condition baseline, records discrepancies and signs receipt.

4. If damage, route deviation or unknown delivery occurs, secure the object and reconcile carrier/insurer/lender evidence. Never retry shipment or transfer title based only on a tracking status.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "crate": "CRATE-1",
  "weight_kg": 35,
  "crate_cubic_m": 0.8,
  "vehicle_capacity_kg": 200,
  "storage_capacity_cubic_m": 4,
  "origin": "studio-ada",
  "destination": "VENUE-1",
  "condition_report": "COND-2",
  "route_km": 80,
  "carrier_quote_usd": 300
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "transport_plan": {
    "crate": "CRATE-1",
    "artwork": "ART-01",
    "origin": "studio-ada",
    "destination": "VENUE-1",
    "route_km": 80,
    "required_cargo_kg": 35,
    "required_storage_cubic_m": 0.8,
    "quote_usd": 300,
    "handoffs": [
      "packer to carrier",
      "carrier to receiving registrar"
    ],
    "condition_report": "COND-2"
  },
  "custody_changed": false,
  "dispatch": "requires signed condition release and qualified handling plan"
}
```

The accountable human performs the actual artistic/physical service; qualified independent art logistics lead, registrar and qualified carrier reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:transport, project:tidal, reviewer-rin and owner-sam; review must bind operation transport, Domain Ecology, artifact digest and evidence:synthetic:transport.

## Limits
If condition gate is held, no transport artifact may imply dispatch. If receiving location changes, revalidate loan, venue, insurance and custody recipient. Missing crate after carrier acceptance creates unknown-outcome reconciliation, not a second shipment.

## Quality checks
Acceptance: Finite cargo/storage capacity and exact destination; Human custody evidence separate from tracking. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/transport/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_transport`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.

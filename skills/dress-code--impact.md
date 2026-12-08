---
name: dress-code-impact
version: 1.0.0
---
# Measured garment mass, deduplicated lifecycle and corrected claim

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for measured garment mass, deduplicated lifecycle and corrected claim. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Define the observation boundary before summing: two identified repaired garmentsG1/G2 measured after repair, no unmeasured diverted material or avoided emissions. Calibrate/check the scale with a known500g reference; record resolution5g and a conservative ±5g reading uncertainty per garment. A device reading alone does not prove future garment use.

2. Worked masses areG1=600g andG2=400g. A duplicate G1 event from another Alliance is ignored by garment+event identity. Unique count2 and total1,000g=1.000kg with worst-case mass uncertainty±0.010kg. Baseline history is the reported presence of a broken zipper/seam; there is no measured avoided-purchase or landfill counterfactual.

3. Destination is owner custody return for continued use, supported by return receipt but not proof of actual future wear duration. State exactly: two identified garments totaling1.000±0.010kg were repaired and returned to owners in this synthetic observation. Do not call that landfill diversion, recycling or carbon-neutrality.

4. Qualified impact reviewer checks source IDs, calibration, units, duplicate handling, custody and wording. If G2 was later found miscoded and actually450g, create corrected observationr2, recompute1.050±0.010kg, tombstone old optional claim/chunks and invalidate projections. Preserve original source and correction lineage without exposing private owners.

5. Learning returns to DUNA/Alliance/Realm only under allowed permission and reviewed redaction. A correction is not silently overwritten history, and index rollback must reapply current tombstones. Any broader avoided-impact model requires independent method, baseline, counterfactual and uncertainty review.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/impact.json. Filled result is examples/domain/impact/result.json, and all ordered atomic payloads/evidence are examples/domain/impact/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:impact:repair-2:2",
    "revision": 2,
    "boundary": "two unique repaired garments returned to owners; synthetic observation",
    "mass_unit": "g",
    "scale_check": {
      "reference_g": 500.0,
      "observed_g": 500.0,
      "resolution_g": 5.0,
      "uncertainty_per_reading_g": 5.0
    },
    "observations": [
      {
        "garment_id": "G1",
        "event_id": "repair-G1",
        "mass_g": 600.0
      },
      {
        "garment_id": "G2",
        "event_id": "repair-G2",
        "mass_g": 450.0
      },
      {
        "garment_id": "G1",
        "event_id": "repair-G1",
        "mass_g": 600.0
      }
    ],
    "baseline": "reported damage, no measured disposal counterfactual",
    "destination": "owner return with custody evidence",
    "avoided_emissions_measured": false
  },
  "result": {
    "unique_garments": 2,
    "duplicates_excluded": 1,
    "original_mass_kg": 1.0,
    "corrected_mass_kg": 1.05,
    "uncertainty_kg": 0.01,
    "claim_revision": 2,
    "bounded_statement": "Two identified garments totaling 1.050 \u00b1 0.010 kg were repaired and returned to owners in this synthetic observation.",
    "independent_review": "synthetic:impact-reviewer",
    "old_claim_tombstone": "tombstone:repair-mass-r1",
    "correction_reason": "G2 source mass corrected from400g to450g",
    "carbon_claim": null,
    "landfill_diversion_claim": null
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: impact_dedupe_mass_uncertainty, impact_no_avoided_claims, impact_correction_tombstone. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Measured garment mass, deduplicated lifecycle and corrected claim

## When to use

- Auditable garment lifecycle and impact statement
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Lot IDs, material mass, repair/resale evidence, customer consent, measurement method and baseline

## Output

- Auditable garment lifecycle and impact statement
- evidence index
- blockers

## Quality checks

- {"scenario": "Repair-count dashboard with evidence flags", "expected": "Independent impact reviewer verifies boundary, method, uncertainty and claim wording"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: impact reviewer

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope

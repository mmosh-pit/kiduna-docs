---
name: dress-code-manufacture
version: 1.0.0
---
# Ten-unit cut/sew/finish/label/QC/rework/release routing

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for ten-unit cut/sew/finish/label/qc/rework/release routing. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Release the work packet only after the approved tech-pack r2, fit-approved pattern r3, lot cotton-A, maker contract, applicable worker/pay review, sample and product safety/label review are pinned. The synthetic example is adult shirts, not children’s sleepwear or certified PPE. Reserve16 m material and13 skilled hours; distinguish network coordination capacity from factory labor/machine capacity.

2. Plan one cutting lay for10 M units at1.6 m each; confirm grain/width/shrink and marker. Cutting operator records10 cut sets, each with unit ID U01–U10 and lot genealogy. Cut authorization is irreversible and separate from sew or shipment. Quarantine miscuts rather than inventing acceptable yield.

3. Sew ten individually identified units to construction notes; record actual time by worker/job without implying employee classification or wage clearance. Finish each unit, trim threads, press within care constraints and attach the exact approved fiber/origin/care/responsible-business label evidence. Label drafting is not regulatory clearance; missing product-specific clearance blocks release.

4. An independent QA person measures each garment half chest and length against56±0.5 and70±0.5 cm, checks sleeve length60±0.5 cm, seam integrity, snap operation, finish and correct label. Preserve initial results. U07 fails seam inspection; quarantine it, open rework, reserve0.75 additional hours already inside13h cap and re-sew the affected seam. Do not average away its failure or subtract rework from worker pay.

5. QA rechecks affected seam and measurements, records final met for U07 while preserving its failed first observation. Reconcile10 cut =10 sewn =10 finished =10 labeled =10 final accepted +0 quarantined. Actual labor12.75h≤13 reserved and material16m≤16 reserved. Reviewer signs exact batch/unit evidence; owner separately releases10 units to fulfillment. If any mandatory result is unknown or a unit missing, accepted count is lower and release cannot claim10.

6. A fabric substitute, pattern change, quantity increase or labor beyond funded cap stops new irreversible work. Create an exact amendment and affected acceptance before continuing; retain prior terms and evidence. Shipping, customer acceptance, outcome and payment remain independent.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/manufacture.json. Filled result is examples/domain/manufacture/result.json, and all ordered atomic payloads/evidence are examples/domain/manufacture/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:manufacture:batch-10:1",
    "revision": 1,
    "batch_id": "batch:open-day-10",
    "product": "adult shirt",
    "pattern_ref": "spec:patterns:open-day:3",
    "tech_pack_ref": "spec:design:open-day:2",
    "material_lot": "lot:cotton-A",
    "quantity": 10,
    "unit_ids": [
      "U01",
      "U02",
      "U03",
      "U04",
      "U05",
      "U06",
      "U07",
      "U08",
      "U09",
      "U10"
    ],
    "size_breakdown": {
      "M": 10
    },
    "material_reserved_m": 16.0,
    "worker_hours_reserved": 13.0,
    "worker_terms_ref": "synthetic:maker-contract-labor-382.50-USDC",
    "measurement_unit": "cm",
    "half_chest_target": 56.0,
    "back_length_target": 70.0,
    "tolerance_cm": 0.5,
    "sample_approval": "synthetic:sample-r3-approved",
    "label_approval": "synthetic:qualified-label-review",
    "product_safety_review": "synthetic:qualified-adult-product-review",
    "release_requires_all_units": true,
    "worker_hourly_usdc": 30.0,
    "worker_labor_cap_usdc": 390.0,
    "sleeve_length_target": 60.0
  },
  "result": {
    "batch_id": "batch:open-day-10",
    "cut_units": 10,
    "sewn_units": 10,
    "finished_units": 10,
    "labeled_units": 10,
    "material_used_m": 16.0,
    "worker_hours_actual": 12.75,
    "units": [
      {
        "unit_id": "U01",
        "size": "M",
        "half_chest_cm": 56.1,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U02",
        "size": "M",
        "half_chest_cm": 55.9,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U03",
        "size": "M",
        "half_chest_cm": 56.1,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U04",
        "size": "M",
        "half_chest_cm": 55.9,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U05",
        "size": "M",
        "half_chest_cm": 56.1,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U06",
        "size": "M",
        "half_chest_cm": 55.9,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U07",
        "size": "M",
        "half_chest_cm": 56.1,
        "back_length_cm": 70.0,
        "seam_initial": "failed",
        "rework_hours": 0.75,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U08",
        "size": "M",
        "half_chest_cm": 55.9,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U09",
        "size": "M",
        "half_chest_cm": 56.1,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      },
      {
        "unit_id": "U10",
        "size": "M",
        "half_chest_cm": 55.9,
        "back_length_cm": 70.0,
        "seam_initial": "met",
        "rework_hours": 0.0,
        "seam_final": "met",
        "label_checked": true,
        "finish_checked": true,
        "accepted": true,
        "sleeve_length_cm": 60.0
      }
    ],
    "quarantine_initial": [
      "U07"
    ],
    "rework": {
      "unit_id": "U07",
      "method": "re-sew failed side seam",
      "hours": 0.75,
      "new_evidence": "synthetic:U07-reinspection-r2",
      "final_status": "met"
    },
    "accepted_units": 10,
    "quarantined_units": 0,
    "independent_reviewer": "synthetic:qa",
    "owner_release": {
      "released_units": 10,
      "destination": "synthetic:fulfillment",
      "payment": "not-authorized-by-release"
    },
    "physical_status": "simulation-only-no-garments-produced",
    "worker_labor_payable_usdc": 382.5,
    "worker_labor_settled_usdc": 0.0,
    "coordination_compensation_usdc": 150.0
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: batch_quantity_reconciliation, per_unit_tolerance_and_quality, capacity_and_lot, rework_before_release. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

Funding coherence: the synthetic maker labor reserve is 13 h × 30 USDC/h = 390 USDC; actual 12.75 h earns 382.50 USDC before separately authorized settlement. The 150 USDC Activity illustration compensates production-manager coordination, not garment-worker sewing wages. Underlying maker labor/material invoices are seller pass-through and excluded from network earned fees. The separate worked quote starts at 12 h × 30 USD = 360 labor; this case adds 0.75 h rework = 22.50, with no worker deduction. USD accounting and USDC settlement arrangements need actual local approval. These are distinct proposed service cases, not additive financial revenue.

## Purpose

- Ten-unit cut/sew/finish/label/QC/rework/release routing

## When to use

- Costed approved batch plan and release checklist
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Locked tech pack and pattern, authorized sample, labor capacity, material lot, quote, buyer deposit terms

## Output

- Costed approved batch plan and release checklist
- evidence index
- blockers

## Quality checks

- {"scenario": "10 adult shirts made to order", "expected": "Independent QA records sample acceptance and lot inspection; product safety reviewer clears applicable rules"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: garment QA lead

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope

---
name: damage-return
version: 1.0.1
description: Reconcile damage, conservation and return
---

# Reconcile damage, conservation and return

## Purpose
Reconcile damage, conservation and return with accountable human service and a complete typed artifact.

## When to use
Trigger: Reconcile damage, conservation and return. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: registrar, conservator, lender and claims reviewer.

## Inputs
Input contract: work/case-schemas/damage-return.input.json. Output contract: work/case-schemas/damage-return.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Privately record exact object, custody leg, before/after condition reports, observed damage, discoverer and time. Secure object and stop affected movement/use; do not infer who caused damage.

2. Qualified conservator assesses condition and recommends stabilization/treatment; title owner, artist/rightsholder and insurer approvals are separately obtained as applicable. Agent cannot certify restoration or waive artist rights.

3. Agree approved treatment, costs, monitoring and return route. Human conservator performs authorized work and documents actual changes; registrar verifies exact condition/return receipt.

4. Independent claims reviewer reconciles liability/insurance/contract obligations. Owner closes only after lender accepts return or documented alternative; payment, title and copyright remain separate.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "before": "COND-1",
  "after": "COND-2",
  "damage": "lifting paint edge upper-right",
  "treatment_quote_usd": 350,
  "return_transport_usd": 150,
  "insurer_status": "notice-preparation",
  "lender": "artist-ada"
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "incident_packet": {
    "artwork": "ART-01",
    "condition_refs": [
      "COND-1",
      "COND-2"
    ],
    "finding": "lifting paint edge upper-right",
    "causation": "undetermined",
    "hold": [
      "movement",
      "display",
      "new licensing"
    ],
    "required_review": [
      "conservator treatment proposal",
      "artist/title-owner consent",
      "insurer terms",
      "lender return acceptance"
    ]
  },
  "cost_candidate_usd": 500,
  "restored": false,
  "returned": false,
  "current_holds": [],
  "prerequisite_gaps": []
}
```

The accountable human performs the actual artistic/physical service; qualified independent registrar, conservator, lender and claims reviewer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:damage-return, project:tidal, reviewer-rin and owner-sam; review must bind operation damage-return, Domain Care, artifact digest and evidence:synthetic:damage-return.

## Limits
Old condition record for ART-02 cannot support ART-01 return. Correct evidence identity and obtain new exact review; restoration does not erase original damage history or restore revoked publicity consent.

## Quality checks
Acceptance: No causation/authentication/restoration invented; Separate qualified treatment and lender return acceptance. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/damage-return/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_damage_return`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.

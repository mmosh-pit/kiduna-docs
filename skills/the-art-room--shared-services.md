---
name: shared-services
version: 1.0.1
description: Compare shared professional and insurance procurement
---

# Compare shared professional and insurance procurement

## Purpose
Compare shared professional and insurance procurement with accountable human service and a complete typed artifact.

## When to use
Trigger: Compare shared professional and insurance procurement. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: procurement lead and independent qualified advisers.

## Inputs
Input contract: work/case-schemas/shared-services.input.json. Output contract: work/case-schemas/shared-services.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Aggregate consented requirements by service while keeping confidential collection values, security and artist contracts compartmented. Shared buying does not create a regulated insurance pool.

2. Compare quotes on equal coverage/deductible/exclusions/territory/custody, specialist qualifications, capacity, claims handling and total cost. Broker/counsel determines lawful insurance arrangement; accounting/appraisal/authentication remain qualified human services.

3. Estimate savings net of coordination and retained risk; allocate charges by transparent agreed basis. Do not guarantee insurability or publish security details.

4. Prepare recommendation and individual contracting/exit terms. Actual purchase, appointment, data transfer and claim submission require separate current authority.

## Complete synthetic worked case
Input values:

```json
{
  "service": "art transport insurance brokerage",
  "individual_quotes_usd": [
    900,
    1100,
    1000
  ],
  "shared_quote_usd": 2500,
  "coordination_usd": 200,
  "deductible_usd": 500,
  "coverage_review": "pending"
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "comparison": {
    "separate_total_usd": 3000,
    "shared_plus_coordination_usd": 2700,
    "modeled_saving_usd": 300,
    "modeled_saving_percent": 10,
    "deductible_usd": 500,
    "coverage_gate": "qualified broker/counsel comparison required"
  },
  "policy_bound": false,
  "insurance_pool_created": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent procurement lead and independent qualified advisers reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:shared-services, project:tidal, reviewer-rin and owner-sam; review must bind operation shared-services, Domain Economics, artifact digest and evidence:synthetic:shared-services.

## Limits
Lower quote excludes public display: reject equivalence and obtain appropriate coverage or retain separate policies. Claimed savings cannot outweigh an uncovered loan obligation.

## Quality checks
Acceptance: Like-for-like qualified review; No invented policy or pooled insurer. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/shared-services/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_shared_services`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.

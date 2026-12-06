---
name: governance
version: 1.0.1
description: Prepare an accountable arts budget decision
---

# Prepare an accountable arts budget decision

## Purpose
Prepare an accountable arts budget decision with accountable human service and a complete typed artifact.

## When to use
Trigger: Prepare an accountable arts budget decision. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: Wonk and independent human governing secretary.

## Inputs
Input contract: work/case-schemas/governance.input.json. Output contract: work/case-schemas/governance.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Identify proposed policy/effect, exact project and funding source, decision body and current authority. Authored mechanisms below are proposals pending independent founding adoption.

2. Prepare alternatives, costs, beneficiaries, conflicts and public-benefit outcomes. Recuse beneficiary-related voters/reviewers and preserve private artist data in restricted annex.

3. Apply adopted notice/quorum/threshold/challenge rules only if evidenced; otherwise return a complete draft with adoption dependency. Votes never execute payment or grant copyright.

4. After actual decision, separately prepare exact budget reservation, contract and payment steps under signer authority. Preserve ballots and revisions; changed amount reopens according to actual rules.

## Complete synthetic worked case
Input values:

```json
{
  "proposal": "PROP-ACCESS-1",
  "project": "project:tidal",
  "amount_usd": 4950,
  "source": "restricted-grant-proposal",
  "benefit": "artist stipends and accessible program",
  "conflict": "panelist related to an applicant"
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "proposal_draft": {
    "id": "PROP-ACCESS-1",
    "effect": "reserve project budget after actual award and adopted authority",
    "amount_usd": 4950,
    "alternatives": [
      "approve scoped budget",
      "reduce scope to confirmed funds",
      "defer pending eligibility"
    ],
    "recusal": "related panelist excluded; replacement required",
    "proposed_mechanism": "14-day notice; 30% eligible quorum; majority ordinary budget; 7-day challenge; two independent treasury signers"
  },
  "adopted": false,
  "funds_reserved": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent Wonk and independent human governing secretary reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:governance, project:tidal, reviewer-rin and owner-sam; review must bind operation governance, Domain Governance, artifact digest and evidence:synthetic:governance.

## Limits
No founding authority means this draft cannot record a passed decision. An actual passed vote still cannot release restricted money for an unrelated exhibition.

## Quality checks
Acceptance: Concrete proposed mechanism without self-adoption; Typed budget effect distinct from payment. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/governance/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_governance`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.

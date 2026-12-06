---
name: ambient-review
description: Record independent evidence review for an exactly scoped Ambient case.
---
# Record independent evidence review
Version1.0.0; method does not grant permissions.

## When to use
Use only when the participant or current authorized workflow requests this exact operation.
Do not use for unconsented outreach, live payment, professional certification or broader site access.

## Inputs
```json
{
  "attestation_id": "review-1"
}
```
This is a synthetic worked input; live fields resolve through trusted host state.

## Steps
Authenticate reviewer distinct from producer and owner closure role. Bind review to exact submission/artifact/criteria and relevant qualified domain. Mandatory unknown/disputed criteria cannot pass. Preserve unchanged valid criteria on resubmission, invalidate changed dependencies explicitly.

## Output
Independent review record for exact artifact
Accountable role: independent reviewer. Output binds case, source revision and actual artifact digest; qualified independent review and separate owner closure are required for consequential delivery. The runtime result is an administrative record or local computation, never proof of physical truth.

## Worked case, decision, failure and correction
Reviewer R checks readiness report A-1 against all criteria and produces V-1. Changing report revision to2 makes V-1 stale; a new review is needed, not silent acceptance.
The human handoff records exact artifact/revision and criterion result. Refusal or a blocked dependency preserves accepted obligations and routes to the named owner; do not replace missing evidence with model confidence.

## Capability and lifecycle
Use ambient.review only after current principal/case/resource checks. Read its exact typed schema in Tools/registry.json. Review record and closure operation remain distinct. Teach → Refine → Test → Save creates a new immutable reviewed method version; imports remain quarantined and old accepted work stays pinned.

## Quality checks
Run tests/test_reference.py, test_operation_cases_review via the generated operation-case matrix. Tests assert actual output meaning and changed-current-authority denial; model dialogue quality is not claimed.

## Purpose
Record independent evidence review produces the exact scoped result described above, with human accountability and no inferred permission.

## Tools needed
Exact capability IDs are declared in manifest.json. Current host authority, resource rights and reviewed catalog eligibility are independently required. Imported scripts are not authorized.


## Revision 1.0.1 operational contract
Bind the current artifact body, method, Domain, case/site, exact revision and digest to the exact active qualified independent review. Reviewer must differ from both producer and closure owner. Recorded review bytes are immutable; a new current review revision requires a new review record and superseding closure, never silent replacement.

Repair evidence: tests/test_repairs.py. The four professional/event/learning methods include actual generated artifact bodies, review and closure in examples/04-service-handoffs/results.json; those synthetic reviewers attest preparation adequacy only, never physical completion.


## Revision 1.0.2 boundary repair
Check full current artifact identity, site_id, case_id, exact case_revision, method, Domain, producer, revision and digest against the authoritative generated head when present and the canonical artifact_scope inside the body. Attestations/closure must match this scope and current authorized case. Contradictory nested body site metadata fails. Body bytes alone do not authenticate external metadata; scope is part of the body hash. Explicitly scoped external/historical artifacts retain their identity; no blanket global newest-version rule applies.

## Limits

- Use only the capabilities the kit allows: ambient.review

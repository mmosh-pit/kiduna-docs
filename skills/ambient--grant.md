---
name: ambient-grant
description: Prepare restricted conservation funding for an exactly scoped Ambient case.
---
# Prepare restricted conservation funding
Version1.0.0; method does not grant permissions.

## When to use
A real or proposed funder has a defined eligible conservation purpose.
Do not use for unconsented outreach, live payment, professional certification or broader site access.

## Inputs
```json
{
  "fund_id": "fund-conservation",
  "site_id": "site-tree",
  "account_id": "account-client",
  "amount_usd": 1200.0,
  "purpose": "restoration"
}
```
This is a synthetic worked input; live fields resolve through trusted host state.

## Steps
Read actual funder eligibility, deadline, restrictions, match, reporting and clawback terms. Confirm applicant legal party, exact site, permitted receiving account and conflicts. Build budget from approved restoration scope; segregate grant principal from booking deposits and unrestricted fees. Check currently uncommitted eligible balance, prior reservations and donor restrictions before preparing a draft allocation. Human authorized signers submit externally. Postaward reports use measured evidence and financial reconciliation, not forecast impact.

## Output
Draft restricted-fund allocation request with current available balance; no grant award or spending.
Accountable role: grant manager. Output binds case, source revision and actual artifact digest; qualified independent review and separate owner closure are required for consequential delivery. The runtime result is an administrative record or local computation, never proof of physical truth.

## Worked case, decision, failure and correction
Fund-conservation has 2,000 USD free and permits restoration at site-tree. A 1,200 request fits; a 2,500 request fails. Same-tenant fund for another site also fails. An old cached draft is unavailable after the fund or receiving account is revoked.
The human handoff records exact artifact/revision and criterion result. Refusal or a blocked dependency preserves accepted obligations and routes to the named owner; do not replace missing evidence with model confidence.

## Capability and lifecycle
Use ambient.grant only after current principal/case/resource checks. Read its exact typed schema in Tools/registry.json. Review record and closure operation remain distinct. Teach → Refine → Test → Save creates a new immutable reviewed method version; imports remain quarantined and old accepted work stays pinned.

## Quality checks
Run tests/test_reference.py, test_operation_cases_grant via the generated operation-case matrix. Tests assert actual output meaning and changed-current-authority denial; model dialogue quality is not claimed.

## Purpose
Prepare restricted conservation funding produces the exact scoped result described above, with human accountability and no inferred permission.

## Tools needed
Exact capability IDs are declared in manifest.json. Current host authority, resource rights and reviewed catalog eligibility are independently required. Imported scripts are not authorized.

## Limits

- Use only the capabilities the kit allows: ambient.grant

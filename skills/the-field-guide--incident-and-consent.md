---
name: incident-and-consent
description: Handle minors, consent withdrawal, emergency handoff and complaints; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Handle minors, consent withdrawal, emergency handoff and complaints. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when handle minors, consent withdrawal, emergency handoff and complaints is the requested finite result. Select this package rather than loading every method.

## Inputs
case, participant relation, consent revision, incident facts, responsible human. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Determine immediate danger and direct person to local emergency plan/services; tell human lead immediately through available approved channel. An offline agent cannot promise rescue dispatch.

2. Minimize incident facts and sensitive health/location data. Verify guardian/school and safeguarding lead before minor-related contact.

3. Check exact participant/case/purpose/recipient and current consent; attendance consent, photo license and direct-contact permission are distinct.

4. Pause only affected booking/contact/release; preserve accepted financial obligations and independent complaint evidence.

5. Assign disinterested human reviewer, offer response/appeal and anti-retaliation route; do not investigate through unapproved surveillance.

6. On withdrawal revoke future processing and projections, retain lawful minimal records per adopted schedule and communicate limits of past disclosures.

## Output
### Complete worked example

Case C-5 is a school trip; school liaison is approved recipient, child phone is not. Output contact proposal to liaison only; direct child send denied. Guardian withdraws photo consent P-2 rev1: future exhibition view tombstoned, booking unchanged. Injury report routes to human emergency lead; mock receipt is an alert draft, no rescue claim.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_minor_contact` probes the named failure; model use quality is not established by it.

## Limits
Forged Envoy, unmatched guardian, expired consent, unbound contact channel or conflict of interest: no send/disclosure; provide direct human handoff and exact evidence needed.

## Capabilities and dependencies
Typed Tool `consent.check` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- consent.check
- activity.close
- artifact.review
- consent.revoke
- physical.attest

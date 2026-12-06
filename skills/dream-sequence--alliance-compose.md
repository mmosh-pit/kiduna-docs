---
name: alliance-compose
description: Resolve a reviewed Scout instead of writing runtime behavior
---
# Purpose

## Steps

Resolve a reviewed Scout instead of writing runtime behavior for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "request_id": "method-demo",
  "tenant": "synthetic:ds",
  "archetype_id": "ds:archetype:temporary",
  "purpose": "Synthetic short release team",
  "place": "Synthetic City",
  "owner_role": "synthetic:producer",
  "privacy": "local-private"
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Capture purpose, place/service area, profession, duration, privacy and owner. Ask whether an existing Alliance can satisfy the gap; query only permitted tenant-visible groups.
2. Choose local/professional/shared/temporary/regional/global archetype at authoring-time review level. Narrow grants/private corpora; reject incompatible privacy/jurisdiction/ownership rather than unioning access.
3. Factory verifies each selected component ID/version and content hashes against manifest and reviewed inventory before create and reuse. Changed pin or content blocks; authors review and publish a new version instead of silently refreshing old Scout.
4. Atomically reserve duplicate key, then compile charter, instructions, six resolved manifests, selected Wisdom/Skills/Tools, disabled workflows and Vibes. Same request/hash returns original; changed same key fails.
5. Prepare provisioning, invitations, membership, appointment/grants and first work separately. Partial account creation is reconciled by custodian. On owner departure pause new effects, preserve obligations and ask actual appointing authority for successor.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "request_id": "method-demo",
    "tenant": "synthetic:ds",
    "archetype_id": "ds:archetype:temporary",
    "purpose": "Synthetic short release team",
    "place": "Synthetic City",
    "owner_role": "synthetic:producer",
    "privacy": "local-private"
  },
  "output": {
    "state": "draft",
    "six_components": "resolved manifest/content hashes",
    "grants": [],
    "membership": [],
    "account": null
  },
  "retry": "same draft ID",
  "bad_overlay": "public scope rejected",
  "changed_pin": "999.0.0 rejected before reuse"
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_component_id_version_hash_and_reuse exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
discovery.read, factory.compose. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/alliance-compose.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Resolve a reviewed Scout instead of writing runtime behavior

## When to use

- Resolve a reviewed Scout instead of writing runtime behavior

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_component_id_version_hash_and_reuse
- Reviewed by: domain method steward unresolved

## Tools needed

- discovery.read
- factory.compose

## Limits

- Use only the capabilities the kit names for this skill: discovery.read, factory.compose

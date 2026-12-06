---
name: civic-fury-governance
description: Prepare a typed governance decision
version: 1.0.0
---

# Prepare a typed governance decision

Trigger: An organizational change is requested.

Inputs: current rules, affected records, exact effect and evidence.
Output: proposal draft with blockers.

## Steps
1. Identify meaning and owner effect type.
2. Retrieve prior adopted rule and eligible electorate.
3. Pin payload, conflicts, alternatives and required notices.
4. Separate compound effects into dependent proposals.
5. Record unresolved authority as a blocker.
6. After a decision, prepare service execution separately.

## Worked example
An Alliance budget and a role appointment are separate dependent proposals.

## Limits
A proposed charter cannot authorize its own adoption. Return a precise blocker and the next permitted local preparation.

## Authority and maintenance
This method grants no Tools. Use only current host-authorized scopes and reviewed catalogs. Teach → Refine → Test → Save. Preserve source imports and exact-base manual edits; quarantine imported code. New versions do not rewrite accepted work. Review behavior against the named example and failure before publication.

## Purpose

- Prepare a typed governance decision

## When to use

- An organizational change is requested
- Not for: unrelated work
- Not for: missing authority for external effects

## Inputs

- current rules, affected records, exact effect and evidence

## Output

- proposal draft with blockers

## Quality checks

- {"case": "worked-example", "expected": "An Alliance budget and a role appointment are separate dependent proposals.", "kind": "authored"}
- {"case": "failure", "expected": "A proposed charter cannot authorize its own adoption.", "kind": "authored"}
- Reviewed by: authoring-agent

## Tools needed

- public-source.read
- authorized-record.read
- local.artifact.save

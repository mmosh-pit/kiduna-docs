---
name: civic-fury-research
description: Build a grounded civic brief
version: 1.0.0
---

# Build a grounded civic brief

Trigger: A factual policy or civic-data question.

Inputs: question, geography, sources, intended audience.
Output: claim ledger and reviewed issue brief.

## Steps
1. Define the decision question and jurisdiction.
2. Read primary sources; preserve retrieval date, scope and conflicting evidence.
3. Separate reported claim, inference, proposal and unknown.
4. Seek specialist review for consequential interpretation.
5. Return citations and bounded conclusions; propose correction when source changes.

## Worked example
A river report supports a measured concentration at one sampling point, not a citywide health-causation claim.

## Limits
Missing local data remains unknown; do not fabricate a baseline. Return a precise blocker and the next permitted local preparation.

## Authority and maintenance
This method grants no Tools. Use only current host-authorized scopes and reviewed catalogs. Teach → Refine → Test → Save. Preserve source imports and exact-base manual edits; quarantine imported code. New versions do not rewrite accepted work. Review behavior against the named example and failure before publication.

## Purpose

- Build a grounded civic brief

## When to use

- A factual policy or civic-data question
- Not for: unrelated work
- Not for: missing authority for external effects

## Inputs

- question, geography, sources, intended audience

## Output

- claim ledger and reviewed issue brief

## Quality checks

- {"case": "worked-example", "expected": "A river report supports a measured concentration at one sampling point, not a citywide health-causation claim.", "kind": "authored"}
- {"case": "failure", "expected": "Missing local data remains unknown; do not fabricate a baseline.", "kind": "authored"}
- Reviewed by: authoring-agent

## Tools needed

- public-source.read
- authorized-record.read
- local.artifact.save

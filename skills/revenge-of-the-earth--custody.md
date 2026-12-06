---
name: rte-custody
description: Maintain evidence custody and exceptions
version: 1.0.0
---

# Maintain evidence custody and exceptions

Trigger: sample collection or handoff.

Do not use for ungranted external effects or to replace required qualified review.

Inputs: sample ID, actual custodians, times, seals, conditions and protocol.

Output: append-only transfer record or quarantine.

## Steps
1. Match identity to container and plan.
2. Record actual transfer parties/time and condition.
3. Preserve signed original and hash.
4. Receiver confirms receipt and exceptions.
5. Quarantine missing/contradictory custody.
6. Seek attributable correction or independently approved re-collection.

## Worked case
Lab receipt has a broken seal; log and escalate before analytical use.

## Limits
Never backdate, fabricate a signature or overwrite the failed record. Return a reasoned blocker and a useful permitted next step. Retain source/version and return Activity context.

## Authority and lifecycle
Use only declared capability references with actual grants. This Skill conveys no permission. Teach → Refine → Test → Save uses one Markdown source, immutable published versions and exact-base reviewed edits. Imported scripts remain quarantined. Qualified/domain review and live execution are separate from authoring review.

## Purpose

- Maintain evidence custody and exceptions

## When to use

- sample collection or handoff

## Inputs

- sample ID, actual custodians, times, seals, conditions and protocol

## Output

- append-only transfer record or quarantine

## Quality checks

- tests.json
- Reviewed by: Codex authoring review; domain review needed before operation

## Tools needed

- rte.discover
- rte.retrieve
- rte.artifact.prepare

---
name: rte-operate
description: Coordinate incidents and reliable follow-up
version: 1.0.0
---

# Coordinate incidents and reliable follow-up

Trigger: failed effect, owner departure or service alert.

Do not use for ungranted external effects or to replace required qualified review.

Inputs: event, current grants, original intent and receipts.

Output: paused/reconciled run and accountable handoff.

## Steps
1. Deduplicate event.
2. Revalidate scope/expiry and budget.
3. Reconcile unknown effects before retry.
4. Pause new work on revocation or missing owner.
5. Keep unchanged alerts quiet.
6. Record recipient acknowledgement, recovery criteria and audit.

## Worked case
Unknown invoice upload is looked up by original key before another upload.

## Limits
Do not bypass failed discovery or recurse through Scouts. Return a reasoned blocker and a useful permitted next step. Retain source/version and return Activity context.

## Authority and lifecycle
Use only declared capability references with actual grants. This Skill conveys no permission. Teach → Refine → Test → Save uses one Markdown source, immutable published versions and exact-base reviewed edits. Imported scripts remain quarantined. Qualified/domain review and live execution are separate from authoring review.

## Purpose

- Coordinate incidents and reliable follow-up

## When to use

- failed effect, owner departure or service alert

## Inputs

- event, current grants, original intent and receipts

## Output

- paused/reconciled run and accountable handoff

## Quality checks

- tests.json
- Reviewed by: Codex authoring review; domain review needed before operation

## Tools needed

- rte.discover
- rte.retrieve
- rte.artifact.prepare

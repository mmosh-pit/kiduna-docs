---
name: rte-validate-data
description: Validate environmental data for stated use
version: 1.0.0
---

# Validate environmental data for stated use

Trigger: lab or sensor package received.

Do not use for ungranted external effects or to replace required qualified review.

Inputs: original data, QC, metadata, method and custody.

Output: qualified analysis dataset.

## Steps
1. Check expected samples/analytes/matrix/method and units.
2. Preserve detection limits and qualifiers.
3. Review blanks, duplicates, calibration, holding/receipt exceptions against approved criteria.
4. Independent QA accepts, qualifies or rejects.
5. Freeze data and exclusion reasons before analysis.

## Worked case
A nondetect retains less-than qualifier and reporting limit.

## Limits
Missing QC blocks consequential inference; no zero substitution. Return a reasoned blocker and a useful permitted next step. Retain source/version and return Activity context.

## Authority and lifecycle
Use only declared capability references with actual grants. This Skill conveys no permission. Teach → Refine → Test → Save uses one Markdown source, immutable published versions and exact-base reviewed edits. Imported scripts remain quarantined. Qualified/domain review and live execution are separate from authoring review.

## Purpose

- Validate environmental data for stated use

## When to use

- lab or sensor package received

## Inputs

- original data, QC, metadata, method and custody

## Output

- qualified analysis dataset

## Quality checks

- tests.json
- Reviewed by: Codex authoring review; domain review needed before operation

## Tools needed

- rte.discover
- rte.retrieve
- rte.artifact.prepare

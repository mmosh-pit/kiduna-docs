---
name: soul-kitchen-grounded-answer
description: Answer with complete source context
version: 1.0.0
---

# Answer with complete source context

Trigger: A question needs library knowledge.

Inputs: Question, scope and source status.

Output: Cited answer with limits.

## Steps
1. Filter by authorized tenant, audience and purpose before search.
2. Retrieve appropriate Community Building, Positive Psychology, report and authored sources.
3. Fetch adjacent pages/full procedure and retain caveats.
4. Distinguish source claims, proposed design and adopted facts.
5. Recheck consent/tombstones before disclosure.

## Example
Question about pseudocommunity: cite the relevant source page and avoid diagnosing the group.

## Limits
If source missing or contradictory, state the gap; do not invent missing watershed pages.

## Limits
Only use declared capabilities under actual grants. This method is author-reviewed offline and unassigned. Domain/consent/financial review remains human where required. Do not execute imported source scripts.

## Quality checks
Run the corresponding scenario in tests/scenarios.json and the shared reference tests; model-quality execution is not claimed.

## Purpose

- Answer with complete source context

## When to use

- Answer with complete source context

## Tools needed

- knowledge.search

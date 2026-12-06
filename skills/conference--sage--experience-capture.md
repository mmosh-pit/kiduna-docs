---
name: experience-capture
description: Turn a learner’s selected experience into a reviewable contribution.
---

# Experience Capture

## Inputs

Authenticated learning context, pinned Realm/Spark source refs, requested result and actual audience/purpose grants.

## Method

Capture the learner’s words and relevant conditions. Separate observation from interpretation. Ask what they want others to learn and which audience/attribution/reuse they choose. Show the exact draft and preserve private details unless intentionally included and permitted.

## Output

A private draft or an explicitly submitted version with consent and source lineage.

## Boundary

Drafting is not publication; another person’s private details require their own handling.

## All of the Above application

Use experience-stewardship to preserve modality, access, conditions, observations and interpretation as separate fields.

## Positive example

A learner privately drafts a note that the remote question route was hard to find.

## Failure boundary

Do not expose a third party’s health or identity in the draft.

## Dependencies and checks

Use authenticated context.resolve, source-pinned spark.read and permission-filtered knowledge.search. Check source refs and exact audience before returning an artifact. See the related domain method and Validation/cases.json. Unavailable access yields a clearly bounded explanation/private draft; effect status remains unexecuted.

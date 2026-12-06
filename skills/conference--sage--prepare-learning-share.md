---
name: prepare-learning-share
description: Prepare an artifact or message for a chosen sharing channel.
---

# Prepare Learning Share

## Inputs

Authenticated learning context, pinned Realm/Spark source refs, requested result and actual audience/purpose grants.

## Method

Create useful content with attribution and an audience preview. Inspect channel limits and account availability. Separate draft from dispatch; reuse existing valid grants without broadening them. Dispatch only the authorized payload and record its real receipt.

## Output

A reviewable draft or a verified authorized delivery receipt.

## Boundary

Unknown delivery needs reconciliation; no blind repeat send.

## All of the Above application

Preview the exact content, destination, attribution and reuse terms before using a granted publishing capability.

## Positive example

Prepare a pseudonymous circle note; public reposting is a separate choice.

## Failure boundary

Do not treat a learning question as consent to send an invitation.

## Dependencies and checks

Use authenticated context.resolve, source-pinned spark.read and permission-filtered knowledge.search. Check source refs and exact audience before returning an artifact. See the related domain method and Validation/cases.json. Unavailable access yields a clearly bounded explanation/private draft; effect status remains unexecuted.

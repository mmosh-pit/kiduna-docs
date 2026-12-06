---
name: agency-finance
description: Reconcile account economics and payments. Use for bounded Agency work with authorized sources and reviewed catalogs.
---

# Reconcile account economics and payments

## Purpose
Reconcile account economics and payments; return reconciled ledger and exceptions.

## When to use
Use when the person requests this result or a reviewed Activity requires it. Do not use it as a grant, contract acceptance, autonomous publication or substitute for qualified legal/financial judgment.

## Inputs
contracts, invoices, provider spend, time and approved payables. Required trusted context: principal, representation, account/scope, current grants, exact record revisions and component pins. Missing factual inputs stay unknown with a named owner role.

## Steps
1. Separate net fees/client funds.
2. match invoice to milestones.
3. reconcile receipts and ageing.
4. accrue accepted supplier obligations.
5. calculate GM/contribution/cash exposure.
6. route payment approval and execution separately.

## Output
reconciled ledger and exceptions, with source/claim status, actual effects and receipts, unresolved constraints and return route.

## Quality checks
Match agreed scope; preserve accepted terms; distinguish proposal from adoption and recorded output from real-world outcome; verify rights and current permission; record uncertain or failed steps. A live Tool is usable only after separate host binding and grant.

## Worked example
A provider charge arrives after pause: reconcile in-flight spend before releasing the client reserve.

## Limits
Unknown payment receipt blocks retry; match original transaction and signer evidence first.

## Test cases
Positive: use the worked example and verify the stated output and boundaries. Negative: remove a mandatory source, grant or reviewer and verify a precise blocker with no external effect. Changed-base: alter the accepted revision and require reconciliation/new acceptance. These are model/procedure evaluation expectations, not claims of a model run.

## Dependencies and lifecycle
Use authorized retrieval and local draft methods; external capabilities depend on the specific Activity and separately granted Tools. Teach → Refine → Test → Save against exact base hash. Imported executable support remains quarantined. Published revisions are immutable; change assignments separately. Return corrected learning only to its permitted knowledge scope.

## Tools needed

- permissioned read
- local draft preparation

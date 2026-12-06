# Receive and reconcile a physical lot into custody

## Steps

Version 1.0.1. Trigger: an authorized scoped request for this finite output. Owner: Warehouse receiving supervisor. Independent reviewer: Independent receiving inspector. Do not use to infer operational authority from membership, a role label, a document or a model judgment. Adjacent input/result schemas and filled execution are portable resources.

1. Appointed site supervisor checks dock appointment, vehicle restraint, pedestrian separation, competent equipment operators, load stability and safe unloading plan. Stop unsafe handling; the Guide cannot operate equipment or certify a site.

2. Receiver verifies shipment/PO, carrier, seal, SKU, lot, pack count, expiry and required temperature evidence against approved specification. Count independently of supplier paperwork; record actual time and observer. Resolve actual po_id to immutable supplier-accepted terms and authenticated acceptance evidence. Match SKU, specification revision, ordered quantity, pack size, owner and custodian; a pending PO draft is not acceptance.

3. Photograph permitted packaging exceptions without exposing people unnecessarily, isolate damaged/contaminated/unknown goods physically and in WMS, and preserve chain of custody. For food use qualified food-safety procedure and applicable sanitary controls.

4. Reconcile expected = accepted + quarantined + short, with overages separately held. Here 100 = 96 + 2 + 2; 96 bags ×25kg =2400kg. Custody receipt does not transfer title or waive claims.

5. Independent inspector approves accepted subset and discrepancy notice to authorized buyer/carrier; store exact lot/bin and evidence. Receipt alone does not authorize sale or dispatch of quarantined goods. Carry unchanged title owner, custodian and accepted-PO terms hash into lot, allocation and packed shipment. Unordered goods stay physically quarantined outside released stock until exact accepted terms exist.

Required acceptance: safe competent physical receiving procedure; exact identity and count reconciliation; independent release or physical/system quarantine. Observations bind actual person, service appointment, accepted spec revision/hash, submission and criterion; the appointed reviewer decides each required criterion. Owner closure, outcome measurement, earned liability and settlement are separate.

Failure and recovery: Broken seal or temperature excursion: hold all implicated units, protect workers and product, notify qualified owner, preserve logger/chain-of-custody evidence; release only exact units after authorized disposition.

Teach → Refine → Test → Save preserves original imports and manual edits. Quarantine scripts; compare exact base, review domain impact and meaningful failure cases, then publish immutable method revision. A Skill confers no Tool grant. Human physical steps need actual qualified operators and observations; synthetic examples are not operating evidence.

## Purpose

- Receive and reconcile a physical lot into custody

## Quality checks

- test_example.py
- Reviewed by: Independent receiving inspector

## Tools needed

- tr.lot.receive.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: tr.lot.receive.prepare

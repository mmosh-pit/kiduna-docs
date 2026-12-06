# Fleet support, maintenance and charging

## Steps

Trigger: a scoped request for fleet support, maintenance and charging. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: VIN/asset serial and service history; manufacturer intervals and qualified inspection; open defect severity; charging site electrical/access compatibility; work order quote and downtime. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Reconcile mileage/time/condition triggers against manufacturer and applicable operator maintenance plans. Capture defect severity through a qualified mechanic.
2. Quarantine safety-critical defects immediately; cancel or reassign dependent trips through dispatcher approval without erasing obligations.
3. Create a specific work order with asset, task, qualified vendor, price ceiling and downtime. Parts or provider substitutions require review.
4. Technician records actual work, parts/lot, measurements and post-service checks; AI cannot sign roadworthiness.
5. For charging, verify connector, safe site, available power, battery limits, dwell and accessible circulation; avoid double-booking charging bays.
6. Release asset only on qualified signed return-to-service evidence; reconcile invoice with work order and retain repeat-failure trend.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Safety-critical open defects prevent assignment; Qualified technician signs exact asset/work revision; Invoice stays within approved ceiling; Charging interval and connector compatible.

Worked execution: Van-1 brake defect blocks every passenger assignment. A $420 approved repair cannot yield a $550 payable without a separately approved $130 change. Mechanic signoff clears only the repaired scope after a documented roadworthiness check.

Failure/recovery: Parts delay: keep quarantine, revise downtime and coordinate replacement capacity; a management request to meet punctuality targets cannot clear a safety hold.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Fleet support, maintenance and charging

## When to use

- Fleet support, maintenance and charging
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.maintenance.work-order.issue
- mp.tool.maintenance.return-to-service.record

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.maintenance.work-order.issue, mp.tool.maintenance.return-to-service.record
- Not for: unrelated mode
- Not for: authority bypass

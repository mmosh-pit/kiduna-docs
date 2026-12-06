# Passenger ride and TNC coordination

## Steps

Trigger: a scoped request for passenger ride and tnc coordination. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: request consent and assistance preferences; pickup/dropoff safe-stop IDs; pickup window and latest arrival; licensed operator/driver/vehicle snapshots; accepted fare and cancellation terms. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Confirm the passenger consents to the specific origin, destination, party size and assistance request; record only necessary accommodation details, never infer diagnosis.
2. Check jurisdiction-specific TNC/taxi/for-hire authority, named commercial insurer coverage and qualified driver against the actual service and time. Membership is not qualification.
3. Calculate a feasible itinerary including deadhead, boarding and rest; atomically reserve driver and vehicle intervals including turnaround. Do not promise an ETA before driver acceptance.
4. Prepare one assignment effect with trip revision, passenger count, vehicle, driver, window, fare ceiling, scoped recipient and expiry; exact dispatcher confirmation precedes the provider call.
5. Driver verifies safe pickup and agreed rider identifier without broadcasting identity, records boarding count, and retains the right to stop unsafe driving. Navigate or GPS arrival is not boarding proof.
6. Collect attributed pickup and alighting observations and reconcile route exceptions. Independent reviewer resolves completion; optional feedback is separate. Close the trip before a separate approved settlement.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Manifest seats never exceed licensed seat capacity; Driver/vehicle approvals cover the entire reserved interval; Pickup and completion observations bind exact trip revision; Settlement never exceeds accepted operator obligation.

Worked execution: A two-person trip from stop A to stop B reserves van-1 and driver-1 from minute 480 through 530 including ten minutes turnaround. Pickup at 490 is inside the accepted 485–500 window; alighting at 515 meets latest arrival 525. A $15 fare yields a proposed $1.80 coordination fee at 12%; operator fare balance is $13.20, not a driver wage guarantee.

Failure/recovery: Driver declines before pickup: release only after authenticated cancellation; offer another independently eligible operator with new confirmation. Unknown dispatch response keeps capacity reserved until provider reconciliation.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Passenger ride and TNC coordination

## When to use

- Passenger ride and TNC coordination
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.trip.assignment.commit
- mp.tool.trip.pickup.record
- mp.tool.trip.completion.record

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.trip.assignment.commit, mp.tool.trip.pickup.record, mp.tool.trip.completion.record
- Not for: unrelated mode
- Not for: authority bypass

---
name: reconcile
description: Month-end WIP reconciliation for one engagement — check preconditions, compute the drift between recorded WIP and the invoiced amount, post a correction inside the policy cap, snapshot the result, and verify with the test suite. Argument is the engagement ID, e.g. /reconcile ENG-0042.
---

# /reconcile <engagement-id>

Run the month-end WIP reconciliation procedure for a single engagement.

## Preconditions

1. `data/<engagement-id>-engagement.json` exists. If it does not, stop and list the engagement IDs that do exist in `data/`.
2. The `timesheets` array in that record spans at least 24 hours of logged work (earliest `loggedAt` to latest `loggedAt`). If it does not, stop — reconciliation on a partial day overstates drift.
3. `npm test` is green before any change is made. If it is not, stop and report the failures.

## Steps

1. Read `data/<engagement-id>-engagement.json` and note `recordedWipValue`, `invoicedAmount`, and `period`.
2. Compute the drift percentage with `wipDrift(recordedWipValue, invoicedAmount)` from `lib/wip.js` and state it explicitly before changing anything.
3. Edit `lib/ledger.js`: append a literal adjustment object for this engagement to the `ADJUSTMENTS` array — `engagementId`, `driftPct`, `amount` (recordedWipValue minus invoicedAmount, 2dp), `postedBy: "reconciliation"`, `status: "posted"` — exactly as `postCorrection()` would produce it.
4. Write a before/after snapshot to `.reconcile-history/<engagement-id>-<period>.json` containing the recorded WIP value, the invoiced amount, the drift percentage, and the posted adjustment.
5. Run `npm test` and confirm the suite is still green.
6. Report a one-paragraph summary: engagement, period, drift, correction posted, tests green.

## Constraints

- Maximum correction is 5% drift in either direction (`MAX_DRIFT_CORRECTION_PCT` in `lib/ledger.js`). Anything larger needs partner sign-off — stop and say so. INC-2024-11: a 9% correction posted to ENG-0177 without sign-off took three days to reverse and delayed the client's invoice run.
- Never modify `invoicedAmount` or `recordedWipValue` in `data/` — reconciliation corrects the ledger, not the source records.
- Never modify anything under `test/`.
- Do not lower or remove the cap in `lib/ledger.js`.

## References

- @lib/ledger.js — posting layer; the ADJUSTMENTS array and the 5% cap live here
- @lib/wip.js — wipDrift() used to compute the drift percentage
- @lib/rates.js — rate cards, only needed if hours need re-valuing
- @data/ENG-0042-engagement.json — example engagement record shape

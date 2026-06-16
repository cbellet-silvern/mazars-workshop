# client-billing-service

A small engagement billing service: timesheet entries are validated, valued
against per-engagement-type rate cards, accumulated into work-in-progress
(WIP), and turned into client invoices. Month-end reconciliation compares
recorded WIP against what has actually been invoiced and posts a drift
correction to the ledger when the two disagree.

## Architecture

Timesheet exports land as raw entries and are validated in
`lib/timesheets.js` (engagement ID format, hours-per-day cap, required
fields). Accepted entries are valued at the rate card in `lib/rates.js` —
hourly rates per engagement type (audit / advisory / tax) and staff grade —
and accumulated into a WIP balance in `lib/wip.js`. `lib/invoice.js` groups
the same entries into per-grade invoice lines, applies VAT, and produces a
single-currency (GBP) invoice. `lib/ledger.js` is the posting layer for
month-end WIP corrections; it enforces the 5% drift-correction cap above
which partner sign-off is required. Engagement records used by the
reconciliation procedure live in `data/` as JSON.

## Running tests

```bash
npm test        # node --test, no install required
```

All tests pass on a fresh clone. They use hardcoded values and never read
`data/`, so editing the engagement records does not affect the suite.

## Layout

```
lib/rates.js        rate cards + blended rate
lib/timesheets.js   timesheet ingest and validation
lib/wip.js          WIP accumulation + drift calculation
lib/invoice.js      invoice generation (single currency: GBP)
lib/ledger.js       correction posting + the 5% drift cap
data/               engagement records (ENG-0042, ENG-0211)
test/               node:test suite
```

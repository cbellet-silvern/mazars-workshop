// Work-in-progress (WIP) accumulation.
// Validated timesheet entries are valued at the engagement's rate card and
// accumulated into a WIP balance. Month-end reconciliation compares the
// recorded WIP balance against what has actually been invoiced.

import { rateFor, round2 } from './rates.js';
import { normalizeEntries } from './timesheets.js';

export function accumulateWip(engagementType, entries) {
  const { accepted, rejected } = normalizeEntries(entries);
  let hours = 0;
  let value = 0;
  for (const entry of accepted) {
    hours += entry.hours;
    value += entry.hours * rateFor(engagementType, entry.staffGrade);
  }
  return {
    hours: round2(hours),
    value: round2(value),
    entryCount: accepted.length,
    rejectedCount: rejected.length,
  };
}

// Drift between recorded WIP value and the amount actually invoiced,
// expressed as a percentage of recorded WIP. Positive drift means WIP was
// recorded that has not yet been billed.
export function wipDrift(recordedWipValue, invoicedAmount) {
  if (recordedWipValue === 0) return 0;
  return round2(((recordedWipValue - invoicedAmount) / recordedWipValue) * 100);
}

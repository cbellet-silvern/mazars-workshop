// Timesheet ingest and validation.
// Raw entries come from the time-capture export and are normalized here
// before they are allowed to accumulate into WIP.

import { round2 } from './rates.js';

const ENGAGEMENT_ID_PATTERN = /^ENG-\d{4}$/;
const MAX_HOURS_PER_DAY = 14;

export function validateEntry(entry) {
  const errors = [];
  if (!entry || typeof entry !== 'object') {
    return { valid: false, errors: ['entry must be an object'] };
  }
  if (entry.engagementId !== undefined && !ENGAGEMENT_ID_PATTERN.test(entry.engagementId)) {
    errors.push('engagementId must match ENG-NNNN');
  }
  if (!entry.staffGrade) {
    errors.push('staffGrade is required');
  }
  if (typeof entry.hours !== 'number' || Number.isNaN(entry.hours)) {
    errors.push('hours must be a number');
  } else if (entry.hours <= 0 || entry.hours > MAX_HOURS_PER_DAY) {
    errors.push(`hours must be > 0 and <= ${MAX_HOURS_PER_DAY}`);
  }
  if (!entry.date) {
    errors.push('date is required (YYYY-MM-DD)');
  }
  return { valid: errors.length === 0, errors };
}

// Drop invalid entries, round hours to 2dp. Invalid rows are reported by
// the caller, not silently fixed — chargeable hours are auditable.
export function normalizeEntries(entries) {
  const accepted = [];
  const rejected = [];
  for (const entry of entries) {
    const result = validateEntry(entry);
    if (result.valid) {
      accepted.push({ ...entry, hours: round2(entry.hours) });
    } else {
      rejected.push({ entry, errors: result.errors });
    }
  }
  return { accepted, rejected };
}

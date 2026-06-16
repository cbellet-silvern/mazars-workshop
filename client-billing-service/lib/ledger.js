// WIP ledger posting layer.
// Month-end reconciliation posts drift corrections here. This is the
// riskiest file in the service: a bad correction flows straight into the
// next invoice run, and reversals require partner sign-off.

import { round2 } from './rates.js';
import { wipDrift } from './wip.js';

// Corrections larger than this (in either direction) need partner sign-off
// and must NOT be posted programmatically.
export const MAX_DRIFT_CORRECTION_PCT = 5;

// Adjustments posted this period. Reconciliation appends entries here;
// the invoice run picks them up as credit/debit lines.
export const ADJUSTMENTS = [];

export function postCorrection(engagementId, recordedWipValue, invoicedAmount, postedBy = 'reconciliation') {
  const drift = wipDrift(recordedWipValue, invoicedAmount);
  if (Math.abs(drift) > MAX_DRIFT_CORRECTION_PCT) {
    throw new Error(
      `Drift of ${drift}% on ${engagementId} exceeds the ${MAX_DRIFT_CORRECTION_PCT}% correction cap — partner sign-off required`
    );
  }
  const adjustment = {
    engagementId,
    driftPct: drift,
    amount: round2(recordedWipValue - invoicedAmount),
    postedBy,
    status: 'posted',
  };
  ADJUSTMENTS.push(adjustment);
  return adjustment;
}

export function adjustmentsFor(engagementId) {
  return ADJUSTMENTS.filter((adjustment) => adjustment.engagementId === engagementId);
}

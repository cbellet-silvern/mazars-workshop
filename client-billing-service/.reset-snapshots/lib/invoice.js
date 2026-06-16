// Invoice generation.
// Builds a client invoice from an engagement's validated timesheet entries.
// NOTE: invoicing is single-currency today — every engagement bills in GBP
// regardless of where the work was delivered. Cross-border engagements are
// converted upstream before they reach this module.

import { rateFor, round2 } from './rates.js';
import { accumulateWip } from './wip.js';
import { normalizeEntries } from './timesheets.js';

export const VAT_RATE = 0.20;
export const INVOICE_CURRENCY = 'GBP';

// Group accepted entries by staff grade into invoice lines.
function buildLines(engagementType, entries) {
  const { accepted } = normalizeEntries(entries);
  const byGrade = new Map();
  for (const entry of accepted) {
    const current = byGrade.get(entry.staffGrade) ?? 0;
    byGrade.set(entry.staffGrade, current + entry.hours);
  }
  const lines = [];
  for (const [grade, hours] of byGrade) {
    const rate = rateFor(engagementType, grade);
    lines.push({
      description: `${grade} time`,
      hours: round2(hours),
      rate,
      amount: round2(hours * rate),
    });
  }
  return lines;
}

export function buildInvoice(engagement, entries) {
  if (!engagement || !engagement.engagementId) {
    throw new Error('engagement with engagementId is required');
  }
  const lines = buildLines(engagement.type, entries);
  const wip = accumulateWip(engagement.type, entries);
  const subtotal = round2(lines.reduce((sum, line) => sum + line.amount, 0));
  const vat = round2(subtotal * VAT_RATE);
  return {
    engagementId: engagement.engagementId,
    client: engagement.client,
    period: engagement.period,
    currency: INVOICE_CURRENCY,
    lines,
    hours: wip.hours,
    subtotal,
    vat,
    total: round2(subtotal + vat),
  };
}

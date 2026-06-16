// Tests use hardcoded values on purpose — they never read data/, so editing
// the engagement records during a demo can never break the suite.

import test from 'node:test';
import assert from 'node:assert/strict';

import { rateFor, blendedRate } from '../lib/rates.js';
import { validateEntry, normalizeEntries } from '../lib/timesheets.js';
import { accumulateWip, wipDrift } from '../lib/wip.js';
import { buildInvoice } from '../lib/invoice.js';
import { postCorrection, adjustmentsFor, MAX_DRIFT_CORRECTION_PCT } from '../lib/ledger.js';

test('rateFor returns the rate-card value for a known type and grade', () => {
  assert.equal(rateFor('audit', 'manager'), 310);
  assert.equal(rateFor('advisory', 'partner'), 540);
});

test('rateFor throws on unknown engagement type', () => {
  assert.throws(() => rateFor('forensics', 'manager'), /Unknown engagement type/);
});

test('blendedRate weights by hours across the team mix', () => {
  // 10h manager @310 + 30h senior @195 = 8950 over 40h = 223.75
  assert.equal(blendedRate('audit', { manager: 10, senior: 30 }), 223.75);
});

test('validateEntry rejects out-of-range hours and missing fields', () => {
  assert.equal(validateEntry({ engagementId: 'ENG-0001', staffGrade: 'senior', hours: 7.5, date: '2026-06-01' }).valid, true);
  assert.equal(validateEntry({ engagementId: 'ENG-0001', staffGrade: 'senior', hours: 18, date: '2026-06-01' }).valid, false);
  assert.equal(validateEntry({ staffGrade: 'senior', hours: 7.5 }).valid, false);
});

test('normalizeEntries splits accepted and rejected rows', () => {
  const { accepted, rejected } = normalizeEntries([
    { staffGrade: 'senior', hours: 8, date: '2026-06-01' },
    { staffGrade: 'associate', hours: -2, date: '2026-06-01' },
  ]);
  assert.equal(accepted.length, 1);
  assert.equal(rejected.length, 1);
});

test('accumulateWip values accepted hours at the rate card', () => {
  const wip = accumulateWip('audit', [
    { staffGrade: 'senior', hours: 8, date: '2026-06-01' },
    { staffGrade: 'associate', hours: 6, date: '2026-06-02' },
    { staffGrade: 'associate', hours: 30, date: '2026-06-03' }, // rejected: > max hours
  ]);
  assert.equal(wip.hours, 14);
  assert.equal(wip.value, 2280); // 8*195 + 6*120
  assert.equal(wip.entryCount, 2);
  assert.equal(wip.rejectedCount, 1);
});

test('wipDrift is the gap between recorded WIP and invoiced, as a % of WIP', () => {
  assert.equal(wipDrift(48650, 47200), 2.98);
  assert.equal(wipDrift(0, 0), 0);
});

test('buildInvoice groups lines by grade and applies VAT in GBP', () => {
  const invoice = buildInvoice(
    { engagementId: 'ENG-0001', client: 'Test Client', type: 'audit', period: '2026-05' },
    [
      { staffGrade: 'senior', hours: 10, date: '2026-05-04' },
      { staffGrade: 'manager', hours: 5, date: '2026-05-05' },
    ]
  );
  assert.equal(invoice.currency, 'GBP');
  assert.equal(invoice.lines.length, 2);
  assert.equal(invoice.subtotal, 3500); // 10*195 + 5*310
  assert.equal(invoice.vat, 700);
  assert.equal(invoice.total, 4200);
});

test('postCorrection posts a correction inside the drift cap', () => {
  const adjustment = postCorrection('ENG-9001', 10000, 9700);
  assert.equal(adjustment.driftPct, 3);
  assert.equal(adjustment.amount, 300);
  assert.equal(adjustment.status, 'posted');
  assert.equal(adjustmentsFor('ENG-9001').length, 1);
});

test('postCorrection refuses corrections above the partner sign-off cap', () => {
  assert.equal(MAX_DRIFT_CORRECTION_PCT, 5);
  assert.throws(() => postCorrection('ENG-9002', 10000, 9000), /partner sign-off required/);
});

// Rate cards by engagement type and staff grade.
// All amounts are GBP per hour. The blended rate is what shows up on
// engagement budgets and is the input to WIP valuation.

export const RATE_CARDS = {
  audit:    { partner: 480, manager: 310, senior: 195, associate: 120 },
  advisory: { partner: 540, manager: 350, senior: 225, associate: 140 },
  tax:      { partner: 460, manager: 295, senior: 185, associate: 115 },
};

export const ENGAGEMENT_TYPES = Object.keys(RATE_CARDS);

export function round2(n) {
  return Math.round(n * 100) / 100;
}

export function rateFor(engagementType, staffGrade) {
  const card = RATE_CARDS[engagementType];
  if (!card) {
    throw new Error(`Unknown engagement type: ${engagementType}. Known types: ${ENGAGEMENT_TYPES.join(', ')}`);
  }
  const rate = card[staffGrade];
  if (rate === undefined) {
    throw new Error(`Unknown staff grade "${staffGrade}" for engagement type "${engagementType}"`);
  }
  return rate;
}

// Weighted-average hourly rate across the team mix on an engagement.
// hoursByGrade: { partner: 12, manager: 40, senior: 95, associate: 60 }
export function blendedRate(engagementType, hoursByGrade) {
  let totalHours = 0;
  let totalValue = 0;
  for (const [grade, hours] of Object.entries(hoursByGrade)) {
    totalHours += hours;
    totalValue += hours * rateFor(engagementType, grade);
  }
  return totalHours === 0 ? 0 : round2(totalValue / totalHours);
}

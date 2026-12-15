export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatINRCompact(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const abs = Math.abs(safe);
  const sign = safe < 0 ? '-' : '';
  if (abs >= 1e7) {
    return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  }
  if (abs >= 1e5) {
    return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  }
  if (abs >= 1e3) {
    return `${sign}₹${(abs / 1e3).toFixed(1)}K`;
  }
  return `${sign}₹${Math.round(abs)}`;
}

/**
 * Future value of 1 rupee invested monthly at the beginning of each month.
 */
export function sipUnitFactor(months: number, annualReturnRate: number): number {
  if (months <= 0) return 0;
  const monthlyRate = annualReturnRate / 12 / 100;
  if (Math.abs(monthlyRate) < 1e-10) {
    return months;
  }
  return ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
}

// ---------------------------------------------------------------------------
// 1. SIP Calculator
// ---------------------------------------------------------------------------
export interface SIPInput {
  monthlyInvestment: number;
  years: number;
  annualReturnRate: number;
}

export interface SIPYearlyPoint {
  year: number;
  invested: number;
  value: number;
  gain: number;
}

export interface SIPResult {
  totalInvested: number;
  futureValue: number;
  wealthGained: number;
  wealthMultiplier: number;
  schedule: SIPYearlyPoint[];
}

export function calculateSIP(input: SIPInput): SIPResult {
  const monthly = Math.max(0, input.monthlyInvestment);
  const years = Math.max(1, Math.round(input.years));
  const rate = Math.max(0, input.annualReturnRate);

  const totalMonths = years * 12;
  const totalInvested = monthly * totalMonths;
  const futureValue = monthly * sipUnitFactor(totalMonths, rate);
  const wealthGained = Math.max(0, futureValue - totalInvested);
  const wealthMultiplier = totalInvested > 0 ? futureValue / totalInvested : 0;

  const schedule: SIPYearlyPoint[] = [];
  for (let y = 1; y <= years; y++) {
    const m = y * 12;
    const inv = monthly * m;
    const val = monthly * sipUnitFactor(m, rate);
    schedule.push({
      year: y,
      invested: Math.round(inv),
      value: Math.round(val),
      gain: Math.round(Math.max(0, val - inv)),
    });
  }

  return {
    totalInvested: Math.round(totalInvested),
    futureValue: Math.round(futureValue),
    wealthGained: Math.round(wealthGained),
    wealthMultiplier,
    schedule,
  };
}

// ---------------------------------------------------------------------------
// 2. SIP Delay Calculator
// ---------------------------------------------------------------------------
export interface SIPDelayInput {
  monthlyInvestment: number;
  years: number;
  annualReturnRate: number;
  delayMonths: number;
}

export interface SIPDelayYearlyPoint {
  year: number;
  todayValue: number;
  delayedValue: number;
}

export interface SIPDelayResult {
  totalMonths: number;
  effectiveDelayMonths: number;
  investedToday: number;
  futureValueToday: number;
  investedDelayed: number;
  futureValueDelayed: number;
  costOfDelay: number;
  missedPrincipal: number;
  missedCompounding: number;
  schedule: SIPDelayYearlyPoint[];
}

export function calculateSIPDelay(input: SIPDelayInput): SIPDelayResult {
  const monthly = Math.max(0, input.monthlyInvestment);
  const years = Math.max(1, Math.round(input.years));
  const rate = Math.max(0, input.annualReturnRate);
  const totalMonths = years * 12;
  const effectiveDelayMonths = Math.min(Math.max(0, Math.round(input.delayMonths)), totalMonths);
  const activeDelayedMonths = totalMonths - effectiveDelayMonths;

  const investedToday = monthly * totalMonths;
  const futureValueToday = monthly * sipUnitFactor(totalMonths, rate);

  const investedDelayed = monthly * activeDelayedMonths;
  const futureValueDelayed = monthly * sipUnitFactor(activeDelayedMonths, rate);

  const costOfDelay = Math.max(0, futureValueToday - futureValueDelayed);
  const missedPrincipal = Math.max(0, investedToday - investedDelayed);
  const missedCompounding = Math.max(0, costOfDelay - missedPrincipal);

  const schedule: SIPDelayYearlyPoint[] = [];
  for (let y = 1; y <= years; y++) {
    const m = y * 12;
    const todayVal = monthly * sipUnitFactor(m, rate);
    const delayedM = Math.max(0, m - effectiveDelayMonths);
    const delayedVal = monthly * sipUnitFactor(delayedM, rate);
    schedule.push({
      year: y,
      todayValue: Math.round(todayVal),
      delayedValue: Math.round(delayedVal),
    });
  }

  return {
    totalMonths,
    effectiveDelayMonths,
    investedToday: Math.round(investedToday),
    futureValueToday: Math.round(futureValueToday),
    investedDelayed: Math.round(investedDelayed),
    futureValueDelayed: Math.round(futureValueDelayed),
    costOfDelay: Math.round(costOfDelay),
    missedPrincipal: Math.round(missedPrincipal),
    missedCompounding: Math.round(missedCompounding),
    schedule,
  };
}

// ---------------------------------------------------------------------------
// 3. Retirement Calculator
// ---------------------------------------------------------------------------
export interface RetirementInput {
  currentAge: number;
  retirementAge: number;
  monthlyExpenseNow: number;
  inflationRate: number;
  currentMonthlySavings: number;
  existingCorpus: number;
  preRetirementReturn: number;
  postRetirementReturn: number;
  lifeExpectancy: number;
}

export interface RetirementTimelinePoint {
  age: number;
  projectedCorpus: number;
  targetNeededAtRet: number;
}

export interface RetirementResult {
  yearsToRetirement: number;
  yearsInRetirement: number;
  monthlyExpenseAtRetirement: number;
  annualExpenseAtRetirement: number;
  corpusRequired: number;
  fvExistingCorpus: number;
  fvCurrentSavings: number;
  projectedCorpus: number;
  shortfall: number;
  surplus: number;
  additionalMonthlySIPRequired: number;
  totalMonthlySavingsRequired: number;
  lumpSumRequiredToday: number;
  timeline: RetirementTimelinePoint[];
}

export function calculateRetirement(input: RetirementInput): RetirementResult {
  const currentAge = Math.max(18, Math.round(input.currentAge));
  const retirementAge = Math.max(currentAge + 1, Math.round(input.retirementAge));
  const lifeExpectancy = Math.max(retirementAge + 1, Math.round(input.lifeExpectancy));

  const yearsToRetirement = retirementAge - currentAge;
  const yearsInRetirement = lifeExpectancy - retirementAge;

  const monthlyExpenseNow = Math.max(0, input.monthlyExpenseNow);
  const inf = Math.max(0, input.inflationRate) / 100;
  const preRet = Math.max(0, input.preRetirementReturn);
  const postRet = Math.max(0, input.postRetirementReturn);

  const monthlyExpenseAtRetirement = monthlyExpenseNow * Math.pow(1 + inf, yearsToRetirement);
  const annualExpenseAtRetirement = monthlyExpenseAtRetirement * 12;

  // Real return post-retirement (monthly compounding adjusted for inflation)
  const realAnnual = (1 + postRet / 100) / (1 + inf) - 1;
  const realMonthly = Math.pow(1 + realAnnual, 1 / 12) - 1;
  const retirementMonths = yearsInRetirement * 12;

  let corpusRequired: number;
  if (Math.abs(realMonthly) < 1e-8) {
    corpusRequired = monthlyExpenseAtRetirement * retirementMonths;
  } else {
    corpusRequired =
      monthlyExpenseAtRetirement *
      ((1 - Math.pow(1 + realMonthly, -retirementMonths)) / realMonthly) *
      (1 + realMonthly);
  }

  const fvExistingCorpus =
    Math.max(0, input.existingCorpus) * Math.pow(1 + preRet / 100, yearsToRetirement);
  const fvCurrentSavings =
    Math.max(0, input.currentMonthlySavings) * sipUnitFactor(yearsToRetirement * 12, preRet);

  const projectedCorpus = fvExistingCorpus + fvCurrentSavings;
  const shortfall = Math.max(0, corpusRequired - projectedCorpus);
  const surplus = Math.max(0, projectedCorpus - corpusRequired);

  const factor = sipUnitFactor(yearsToRetirement * 12, preRet);
  const additionalMonthlySIPRequired = shortfall > 0 && factor > 0 ? shortfall / factor : 0;
  const totalMonthlySavingsRequired =
    Math.max(0, input.currentMonthlySavings) + additionalMonthlySIPRequired;
  const lumpSumRequiredToday =
    shortfall > 0 ? shortfall / Math.pow(1 + preRet / 100, yearsToRetirement) : 0;

  const timeline: RetirementTimelinePoint[] = [];
  for (let y = 0; y <= yearsToRetirement; y++) {
    const fvEx = Math.max(0, input.existingCorpus) * Math.pow(1 + preRet / 100, y);
    const fvSav = Math.max(0, input.currentMonthlySavings) * sipUnitFactor(y * 12, preRet);
    timeline.push({
      age: currentAge + y,
      projectedCorpus: Math.round(fvEx + fvSav),
      targetNeededAtRet: Math.round(corpusRequired),
    });
  }

  return {
    yearsToRetirement,
    yearsInRetirement,
    monthlyExpenseAtRetirement: Math.round(monthlyExpenseAtRetirement),
    annualExpenseAtRetirement: Math.round(annualExpenseAtRetirement),
    corpusRequired: Math.round(corpusRequired),
    fvExistingCorpus: Math.round(fvExistingCorpus),
    fvCurrentSavings: Math.round(fvCurrentSavings),
    projectedCorpus: Math.round(projectedCorpus),
    shortfall: Math.round(shortfall),
    surplus: Math.round(surplus),
    additionalMonthlySIPRequired: Math.round(additionalMonthlySIPRequired),
    totalMonthlySavingsRequired: Math.round(totalMonthlySavingsRequired),
    lumpSumRequiredToday: Math.round(lumpSumRequiredToday),
    timeline,
  };
}

// ---------------------------------------------------------------------------
// 4. Education Calculator
// ---------------------------------------------------------------------------
export interface EducationInput {
  childAge: number;
  collegeAge: number;
  durationYears: number;
  currentAnnualCost: number;
  existingSavings: number;
  expectedReturn: number;
  inflationRate: number;
}

export interface EducationYearBreakdown {
  studyYear: number;
  childAge: number;
  inflatedCost: number;
  presentValueAtCollegeStart: number;
}

export interface EducationResult {
  yearsToCollege: number;
  firstYearFutureCost: number;
  totalCurrentCost: number;
  totalInflatedCost: number;
  corpusNeededAtCollegeStart: number;
  fvExistingSavings: number;
  netCorpusGap: number;
  surplus: number;
  monthlySIPRequired: number;
  lumpSumRequiredToday: number;
  collegeSchedule: EducationYearBreakdown[];
}

export function calculateEducation(input: EducationInput): EducationResult {
  const childAge = Math.max(0, Math.round(input.childAge));
  const collegeAge = Math.max(childAge + 1, Math.round(input.collegeAge));
  const durationYears = Math.max(1, Math.round(input.durationYears));

  const yearsToCollege = collegeAge - childAge;
  const currentAnnualCost = Math.max(0, input.currentAnnualCost);
  const existingSavings = Math.max(0, input.existingSavings);
  const expectedReturn = Math.max(0, input.expectedReturn);
  const inf = Math.max(0, input.inflationRate) / 100;
  const ror = expectedReturn / 100;

  const collegeSchedule: EducationYearBreakdown[] = [];
  let totalInflatedCost = 0;
  let corpusNeededAtCollegeStart = 0;

  for (let k = 0; k < durationYears; k++) {
    const inflated = currentAnnualCost * Math.pow(1 + inf, yearsToCollege + k);
    const pvAtEntry = inflated / Math.pow(1 + ror, k);
    totalInflatedCost += inflated;
    corpusNeededAtCollegeStart += pvAtEntry;
    collegeSchedule.push({
      studyYear: k + 1,
      childAge: collegeAge + k,
      inflatedCost: Math.round(inflated),
      presentValueAtCollegeStart: Math.round(pvAtEntry),
    });
  }

  const firstYearFutureCost = collegeSchedule[0]?.inflatedCost ?? 0;
  const totalCurrentCost = currentAnnualCost * durationYears;
  const fvExistingSavings = existingSavings * Math.pow(1 + ror, yearsToCollege);

  const netCorpusGap = Math.max(0, corpusNeededAtCollegeStart - fvExistingSavings);
  const surplus = Math.max(0, fvExistingSavings - corpusNeededAtCollegeStart);

  const factor = sipUnitFactor(yearsToCollege * 12, expectedReturn);
  const monthlySIPRequired = netCorpusGap > 0 && factor > 0 ? netCorpusGap / factor : 0;
  const lumpSumRequiredToday =
    netCorpusGap > 0 ? netCorpusGap / Math.pow(1 + ror, yearsToCollege) : 0;

  return {
    yearsToCollege,
    firstYearFutureCost: Math.round(firstYearFutureCost),
    totalCurrentCost: Math.round(totalCurrentCost),
    totalInflatedCost: Math.round(totalInflatedCost),
    corpusNeededAtCollegeStart: Math.round(corpusNeededAtCollegeStart),
    fvExistingSavings: Math.round(fvExistingSavings),
    netCorpusGap: Math.round(netCorpusGap),
    surplus: Math.round(surplus),
    monthlySIPRequired: Math.round(monthlySIPRequired),
    lumpSumRequiredToday: Math.round(lumpSumRequiredToday),
    collegeSchedule,
  };
}

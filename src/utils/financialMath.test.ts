import { describe, expect, it } from 'vitest';
import {
  calculateEducation,
  calculateRetirement,
  calculateSIP,
  calculateSIPDelay,
  formatINR,
  formatINRCompact,
} from './financialMath';

describe('formatINR helpers', () => {
  it('formats Indian Rupee numbers using en-IN grouping', () => {
    expect(formatINR(150000)).toBe('₹1,50,000');
    expect(formatINRCompact(12500000)).toBe('₹1.25 Cr');
    expect(formatINRCompact(350000)).toBe('₹3.50 L');
  });
});

describe('calculateSIP', () => {
  it('computes standard beginning-of-month SIP future value accurately', () => {
    const res = calculateSIP({
      monthlyInvestment: 15000,
      years: 15,
      annualReturnRate: 15,
    });
    expect(res.totalInvested).toBe(2700000);
    // FV for 15,000/mo @ 15% p.a. for 15 yrs (180 months, beginning of month) ~ 1,01,52,929
    expect(res.futureValue).toBeGreaterThan(10000000);
    expect(res.futureValue).toBeLessThan(10250000);
    expect(res.wealthGained).toBe(res.futureValue - res.totalInvested);
    expect(res.schedule).toHaveLength(15);
    expect(res.schedule[14].value).toBe(res.futureValue);
  });

  it('handles 0% return gracefully without division by zero', () => {
    const res = calculateSIP({
      monthlyInvestment: 10000,
      years: 5,
      annualReturnRate: 0,
    });
    expect(res.totalInvested).toBe(600000);
    expect(res.futureValue).toBe(600000);
    expect(res.wealthGained).toBe(0);
  });
});

describe('calculateSIPDelay', () => {
  it('quantifies exact wealth lost due to delaying SIP start', () => {
    const res = calculateSIPDelay({
      monthlyInvestment: 5000,
      years: 5,
      annualReturnRate: 12,
      delayMonths: 6,
    });
    expect(res.totalMonths).toBe(60);
    expect(res.effectiveDelayMonths).toBe(6);
    expect(res.investedToday).toBe(300000);
    expect(res.investedDelayed).toBe(270000);
    expect(res.futureValueToday).toBeGreaterThan(res.futureValueDelayed);
    expect(res.costOfDelay).toBe(res.futureValueToday - res.futureValueDelayed);
    expect(res.missedPrincipal).toBe(30000);
    expect(res.missedCompounding).toBeGreaterThan(0);
  });
});

describe('calculateRetirement', () => {
  it('projects corpus required and shortfall for default retirement profile', () => {
    const res = calculateRetirement({
      currentAge: 30,
      retirementAge: 60,
      monthlyExpenseNow: 30000,
      inflationRate: 6,
      currentMonthlySavings: 5000,
      existingCorpus: 100000,
      preRetirementReturn: 12,
      postRetirementReturn: 7,
      lifeExpectancy: 80,
    });

    expect(res.yearsToRetirement).toBe(30);
    expect(res.yearsInRetirement).toBe(20);
    // 30,000 * (1.06)^30 ~ 1,72,305
    expect(res.monthlyExpenseAtRetirement).toBeCloseTo(172305, -2);
    expect(res.corpusRequired).toBeGreaterThan(30000000);
    expect(res.projectedCorpus).toBe(res.fvExistingCorpus + res.fvCurrentSavings);
    expect(res.shortfall).toBeGreaterThan(0);
    expect(res.additionalMonthlySIPRequired).toBeGreaterThan(0);
    expect(res.timeline).toHaveLength(31);
  });
});

describe('calculateEducation', () => {
  it('calculates inflated college costs and monthly SIP needed', () => {
    const res = calculateEducation({
      childAge: 8,
      collegeAge: 18,
      durationYears: 5,
      currentAnnualCost: 200000,
      existingSavings: 0,
      expectedReturn: 12,
      inflationRate: 6,
    });

    expect(res.yearsToCollege).toBe(10);
    expect(res.totalCurrentCost).toBe(1000000);
    expect(res.firstYearFutureCost).toBeCloseTo(200000 * Math.pow(1.06, 10), -1);
    expect(res.totalInflatedCost).toBeGreaterThan(res.corpusNeededAtCollegeStart);
    expect(res.monthlySIPRequired).toBeGreaterThan(0);
    expect(res.collegeSchedule).toHaveLength(5);
  });

  it('recognizes surplus when existing savings exceed corpus needed', () => {
    const res = calculateEducation({
      childAge: 5,
      collegeAge: 18,
      durationYears: 4,
      currentAnnualCost: 150000,
      existingSavings: 2000000,
      expectedReturn: 12,
      inflationRate: 6,
    });
    expect(res.netCorpusGap).toBe(0);
    expect(res.monthlySIPRequired).toBe(0);
    expect(res.surplus).toBeGreaterThan(0);
  });
});

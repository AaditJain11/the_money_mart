import { describe, expect, it } from 'vitest';
import {
  THREE_BUCKET_DEFAULTS,
  buildBucketScheduleCsv,
  calculateThreeBucket,
  numberToIndianWords,
} from './threeBucketMath';

describe('numberToIndianWords', () => {
  it('converts Indian crore and lakh amounts cleanly', () => {
    expect(numberToIndianWords(70000000)).toBe('Seven Crore Rupees');
    expect(numberToIndianWords(392000)).toBe('Three Lakh Ninety Two Thousand Rupees');
    expect(numberToIndianWords(25000)).toBe('Twenty Five Thousand Rupees');
    expect(numberToIndianWords(0)).toBe('Zero Rupees');
  });
});

describe('calculateThreeBucket', () => {
  it('reproduces default 7 Cr 3-bucket strategy longevity and month-by-month transitions', () => {
    const res = calculateThreeBucket(THREE_BUCKET_DEFAULTS);

    expect(res.isAllocationValid).toBe(true);
    expect(res.gigDurationMonths).toBe(36);
    expect(res.conventionalMonths).toBe(210);
    expect(res.conventionalYears).toBeCloseTo(17.5, 1);

    expect(res.totalMonths).toBe(732);
    expect(res.totalYears).toBeCloseTo(61.0, 1);
    expect(res.bonusYears).toBeCloseTo(43.5, 1);

    expect(res.bucket1Schedule).toHaveLength(63);
    expect(res.bucket2Schedule).toHaveLength(153);
    expect(res.bucket3Schedule).toHaveLength(732);

    // Exact transition checks
    expect(res.bucket1Schedule[62].fvCorpus).toBe(227851);
    expect(res.bucket2Schedule[62].fvWithdrawal).toBe(252204);
    expect(res.bucket3Schedule[152].fvCorpus).toBe(101409599);
    expect(res.bucket3Schedule[152].fvWithdrawal).toBe(338218);
    expect(res.bucket3Schedule[731].fvCorpus).toBe(1166179);

    expect(res.isSurplus).toBe(true);
    expect(res.surplusOrDeficit).toBeGreaterThan(20000000);
  });

  it('computes deficit and bridge investments when corpus is 3 Cr', () => {
    const res = calculateThreeBucket({
      ...THREE_BUCKET_DEFAULTS,
      investableCorpus: 30000000,
    });

    expect(res.conventionalMonths).toBe(82);
    expect(res.totalMonths).toBe(101);
    expect(res.bucket1Schedule).toHaveLength(27);
    expect(res.bucket2Schedule).toHaveLength(56);
    expect(res.bucket3Schedule).toHaveLength(101);

    expect(res.isSurplus).toBe(false);
    expect(res.surplusOrDeficit).toBeLessThan(0);
    expect(res.deficitLumpSumToday).toBeGreaterThan(95000000);
    expect(res.deficitMonthlySIP).toBeGreaterThan(8500000);
  });

  it('guards CSV cells against formula injection', () => {
    const csv = buildBucketScheduleCsv('=CMD()', [
      { month: 0, fvCorpus: 100, fvWithdrawal: 10, balance: 90 },
    ]);
    expect(csv).toContain("'=CMD()");
  });
});

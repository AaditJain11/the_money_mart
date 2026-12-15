import { sipUnitFactor } from './financialMath';

export interface ThreeBucketInput {
  currentAge: number;
  retirementAge: number;
  investableCorpus: number;
  firstMonthExpenses: number;
  inflationRate: number;
  bucket1Return: number;
  bucket1Allocation: number;
  bucket2Return: number;
  bucket2Allocation: number;
  bucket3Return: number;
  bucket3Allocation: number;
  monthlyGigIncome: number;
  gigIncomeTillAge: number;
  targetYears: number;
}

export interface ThreeBucketScheduleRow {
  month: number;
  fvCorpus: number;
  fvWithdrawal: number;
  balance: number;
}

export interface BucketSummary {
  id: 'bucket1' | 'bucket2' | 'bucket3';
  name: string;
  shortLabel: string;
  returnPA: number;
  allocationPct: number;
  allocationAmount: number;
  returnPM: number;
  realReturnPA: number;
  realReturnPM: number;
  monthsLasting: number;
  yearsLasting: number;
}

export interface ThreeBucketResult {
  totalAllocationPct: number;
  isAllocationValid: boolean;
  gigDurationMonths: number;
  totalMonths: number;
  totalYears: number;
  conventionalMonths: number;
  conventionalYears: number;
  bonusYears: number;
  buckets: [BucketSummary, BucketSummary, BucketSummary];
  corpusNeededForTarget: number;
  surplusOrDeficit: number;
  isSurplus: boolean;
  yearsToRetirement: number;
  deficitLumpSumToday: number;
  deficitMonthlySIP: number;
  conventionalSchedule: ThreeBucketScheduleRow[];
  bucket1Schedule: ThreeBucketScheduleRow[];
  bucket2Schedule: ThreeBucketScheduleRow[];
  bucket3Schedule: ThreeBucketScheduleRow[];
}

export const THREE_BUCKET_DEFAULTS: ThreeBucketInput = {
  currentAge: 49,
  retirementAge: 50,
  investableCorpus: 70000000,
  firstMonthExpenses: 392000,
  inflationRate: 4,
  bucket1Return: 6,
  bucket1Allocation: 33.3333,
  bucket2Return: 9,
  bucket2Allocation: 33.3333,
  bucket3Return: 12,
  bucket3Allocation: 33.3333,
  monthlyGigIncome: 25000,
  gigIncomeTillAge: 53,
  targetYears: 40,
};

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigitWords(n: number): string {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o > 0 ? `${TENS[t]} ${ONES[o]}` : TENS[t];
}

function threeDigitWords(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  const parts: string[] = [];
  if (h > 0) parts.push(`${ONES[h]} Hundred`);
  if (rem > 0) parts.push(twoDigitWords(rem));
  return parts.join(' ');
}

export function numberToIndianWords(amount: number): string {
  const safe = Math.round(Math.abs(Number.isFinite(amount) ? amount : 0));
  if (safe === 0) return 'Zero Rupees';

  const crore = Math.floor(safe / 10000000);
  const lakh = Math.floor((safe % 10000000) / 100000);
  const thousand = Math.floor((safe % 100000) / 1000);
  const rest = safe % 1000;

  const parts: string[] = [];
  if (crore > 0) {
    parts.push(`${crore >= 100 ? numberToIndianWordsRaw(crore) : twoDigitWords(crore)} Crore`);
  }
  if (lakh > 0) parts.push(`${twoDigitWords(lakh)} Lakh`);
  if (thousand > 0) parts.push(`${twoDigitWords(thousand)} Thousand`);
  if (rest > 0) parts.push(threeDigitWords(rest));

  return `${parts.join(' ')} Rupees`;
}

function numberToIndianWordsRaw(n: number): string {
  if (n < 100) return twoDigitWords(n);
  if (n < 1000) return threeDigitWords(n);
  const k = Math.floor(n / 1000);
  const rem = n % 1000;
  return [k > 0 ? `${twoDigitWords(k)} Thousand` : '', rem > 0 ? threeDigitWords(rem) : '']
    .filter(Boolean)
    .join(' ');
}

function calcMonthlyRate(annualPct: number): number {
  return Math.pow(1 + Math.max(-99, annualPct) / 100, 1 / 12) - 1;
}

function calcRealAnnualRate(returnPct: number, inflationPct: number): number {
  return (1 + returnPct / 100) / (1 + inflationPct / 100) - 1;
}

export function calculateThreeBucket(input: ThreeBucketInput): ThreeBucketResult {
  const corpus = Math.max(0, input.investableCorpus);
  const exp0 = Math.max(0, input.firstMonthExpenses);
  const infPct = Math.max(0, input.inflationRate);
  const gm = calcMonthlyRate(infPct);

  const allocs = [
    Math.max(0, input.bucket1Allocation),
    Math.max(0, input.bucket2Allocation),
    Math.max(0, input.bucket3Allocation),
  ];
  const totalAllocationPct = allocs[0] + allocs[1] + allocs[2];
  const isAllocationValid = Math.abs(totalAllocationPct - 100) <= 0.1;

  // Normalize slightly if within 33.3333 * 3 = 99.9999 so exact allocation sums cleanly to corpus
  const normFactor = totalAllocationPct > 0 ? 100 / totalAllocationPct : 0;
  const effectiveAllocs = isAllocationValid
    ? allocs.map((a) => (a * normFactor) / 100)
    : allocs.map((a) => a / 100);

  const returnsPA = [
    Math.max(0, input.bucket1Return),
    Math.max(0, input.bucket2Return),
    Math.max(0, input.bucket3Return),
  ];
  const rMonths = returnsPA.map(calcMonthlyRate);

  const gig0 = Math.max(0, input.monthlyGigIncome);
  const gigDurationMonths = Math.max(
    0,
    Math.round((input.gigIncomeTillAge - input.retirementAge) * 12)
  );

  // 1. Conventional single-asset schedule @ Bucket 1 return (no gig income)
  const conventionalSchedule: ThreeBucketScheduleRow[] = [];
  let convBal = corpus;
  const maxSimMonths = 1200; // 100-year safety cap
  if (corpus > 0 && exp0 > 0) {
    for (let m = 0; m < maxSimMonths; m++) {
      const w = exp0 * Math.pow(1 + gm, m);
      if (convBal <= 0) break;
      const paid = Math.min(convBal, w);
      const nextBal = Math.max(0, convBal - paid);
      conventionalSchedule.push({
        month: m,
        fvCorpus: Math.round(convBal),
        fvWithdrawal: Math.round(paid),
        balance: Math.round(nextBal),
      });
      if (nextBal <= 0) break;
      convBal = nextBal * (1 + rMonths[0]);
    }
  }
  const conventionalMonths = conventionalSchedule.length;
  const conventionalYears = conventionalMonths / 12;

  // 2. Three-Bucket month-by-month simulation
  const bucket1Schedule: ThreeBucketScheduleRow[] = [];
  const bucket2Schedule: ThreeBucketScheduleRow[] = [];
  const bucket3Schedule: ThreeBucketScheduleRow[] = [];

  let b1 = corpus * effectiveAllocs[0];
  let b2 = corpus * effectiveAllocs[1];
  let b3 = corpus * effectiveAllocs[2];

  let b1Active = b1 > 0;
  let b2Active = b2 > 0;
  let b3Active = b3 > 0;

  let b1FracLast = 0;
  let b2FracLast = 0;
  let b3FracLast = 0;

  if (corpus > 0 && exp0 > 0 && totalAllocationPct > 0) {
    for (let m = 0; m < maxSimMonths; m++) {
      const w = exp0 * Math.pow(1 + gm, m);
      const gig = m < gigDurationMonths ? gig0 * Math.pow(1 + gm, m) : 0;

      if (!b1Active && !b2Active && !b3Active) break;

      let rem = w;
      let w1 = 0;
      let w2 = 0;
      let w3 = 0;

      const b1Start = b1;
      const b2Start = b2;
      const b3Start = b3;

      if (b1Active && b1 > 0) {
        w1 = Math.min(b1, rem);
        b1 -= w1;
        rem -= w1;
        bucket1Schedule.push({
          month: m,
          fvCorpus: Math.round(b1Start),
          fvWithdrawal: Math.round(w1),
          balance: Math.round(b1),
        });
        if (b1 <= 0.01) {
          b1 = 0;
          b1Active = false;
          b1FracLast = w > 0 ? w1 / w : 1;
        }
      }

      if (b2Active && b2 > 0) {
        if (rem > 0) {
          w2 = Math.min(b2, rem);
          b2 -= w2;
          rem -= w2;
        }
        bucket2Schedule.push({
          month: m,
          fvCorpus: Math.round(b2Start),
          fvWithdrawal: Math.round(w2),
          balance: Math.round(b2),
        });
        if (b2 <= 0.01) {
          b2 = 0;
          b2Active = false;
          b2FracLast = w > 0 ? w2 / w : 1;
        }
      }

      if (b3Active && (b3 > 0 || gig > 0)) {
        if (rem > 0) {
          w3 = Math.min(b3, rem);
          b3 -= w3;
          rem -= w3;
        }
        bucket3Schedule.push({
          month: m,
          fvCorpus: Math.round(b3Start),
          fvWithdrawal: Math.round(w3),
          balance: Math.round(b3),
        });
        if (rem > 0 && b3 <= 0.01) {
          b3 = 0;
          b3Active = false;
          b3FracLast = w > 0 ? w3 / w : 1;
        }
      }

      if (!b1Active && !b2Active && !b3Active) break;

      if (b1Active) b1 *= 1 + rMonths[0];
      if (b2Active) b2 *= 1 + rMonths[1];
      if (b3Active) b3 = b3 * (1 + rMonths[2]) + gig;
    }
  }

  const totalMonths = Math.max(
    bucket1Schedule.length,
    bucket2Schedule.length,
    bucket3Schedule.length
  );
  const totalYears = totalMonths / 12;
  const bonusYears = totalYears - conventionalYears;

  // Bucket individual lasting spans (exact transitions)
  const b1MonthsExact =
    bucket1Schedule.length > 0 ? bucket1Schedule.length - 1 + (b1FracLast || 1) : 0;
  const b2EndExact =
    bucket2Schedule.length > 0 ? bucket2Schedule.length - 1 + (b2FracLast || 1) : b1MonthsExact;
  const b2MonthsExact = Math.max(0, b2EndExact - b1MonthsExact);
  const b3EndExact =
    bucket3Schedule.length > 0 ? bucket3Schedule.length - 1 + (b3FracLast || 1) : b2EndExact;
  const b3MonthsExact = Math.max(0, b3EndExact - b2EndExact);

  const buckets: [BucketSummary, BucketSummary, BucketSummary] = [
    {
      id: 'bucket1',
      name: 'Bucket 1 — Conservative Hybrid',
      shortLabel: 'Bucket 1 · Conservative',
      returnPA: returnsPA[0],
      allocationPct: allocs[0],
      allocationAmount: Math.round(corpus * effectiveAllocs[0]),
      returnPM: rMonths[0] * 100,
      realReturnPA: calcRealAnnualRate(returnsPA[0], infPct) * 100,
      realReturnPM: calcMonthlyRate(calcRealAnnualRate(returnsPA[0], infPct) * 100) * 100,
      monthsLasting: bucket1Schedule.length,
      yearsLasting: b1MonthsExact / 12,
    },
    {
      id: 'bucket2',
      name: 'Bucket 2 — Aggressive Hybrid',
      shortLabel: 'Bucket 2 · Aggressive',
      returnPA: returnsPA[1],
      allocationPct: allocs[1],
      allocationAmount: Math.round(corpus * effectiveAllocs[1]),
      returnPM: rMonths[1] * 100,
      realReturnPA: calcRealAnnualRate(returnsPA[1], infPct) * 100,
      realReturnPM: calcMonthlyRate(calcRealAnnualRate(returnsPA[1], infPct) * 100) * 100,
      monthsLasting: Math.max(0, bucket2Schedule.length - bucket1Schedule.length),
      yearsLasting: b2MonthsExact / 12,
    },
    {
      id: 'bucket3',
      name: 'Bucket 3 — Equity',
      shortLabel: 'Bucket 3 · Equity',
      returnPA: returnsPA[2],
      allocationPct: allocs[2],
      allocationAmount: Math.round(corpus * effectiveAllocs[2]),
      returnPM: rMonths[2] * 100,
      realReturnPA: calcRealAnnualRate(returnsPA[2], infPct) * 100,
      realReturnPM: calcMonthlyRate(calcRealAnnualRate(returnsPA[2], infPct) * 100) * 100,
      monthsLasting: Math.max(0, bucket3Schedule.length - bucket2Schedule.length),
      yearsLasting: b3MonthsExact / 12,
    },
  ];

  const targetYears = Math.max(1, input.targetYears);
  const corpusNeededForTarget =
    totalYears > 0 ? Math.round(corpus * (targetYears / totalYears)) : 0;
  const surplusOrDeficit = Math.round(corpus - corpusNeededForTarget);
  const isSurplus = surplusOrDeficit >= 0;

  const yearsToRetirement = Math.max(0, input.retirementAge - input.currentAge);
  const deficit = isSurplus ? 0 : Math.abs(surplusOrDeficit);
  const eqRatePA = returnsPA[2];
  const eqRatePM = rMonths[2];

  const deficitLumpSumToday =
    deficit > 0
      ? Math.round(deficit / Math.pow(1 + eqRatePA / 100, yearsToRetirement))
      : 0;

  let deficitMonthlySIP = 0;
  if (deficit > 0 && yearsToRetirement > 0) {
    const preMonths = Math.max(1, Math.round(yearsToRetirement * 12));
    if (eqRatePM > 0) {
      const factor = ((Math.pow(1 + eqRatePM, preMonths) - 1) / eqRatePM) * (1 + eqRatePM);
      deficitMonthlySIP = Math.round(deficit / factor);
    } else {
      deficitMonthlySIP = Math.round(deficit / preMonths);
    }
  } else if (deficit > 0) {
    deficitMonthlySIP = Math.round(deficit / sipUnitFactor(12, eqRatePA));
  }

  return {
    totalAllocationPct,
    isAllocationValid,
    gigDurationMonths,
    totalMonths,
    totalYears,
    conventionalMonths,
    conventionalYears,
    bonusYears,
    buckets,
    corpusNeededForTarget,
    surplusOrDeficit,
    isSurplus,
    yearsToRetirement,
    deficitLumpSumToday,
    deficitMonthlySIP,
    conventionalSchedule,
    bucket1Schedule,
    bucket2Schedule,
    bucket3Schedule,
  };
}

function escapeCsvCell(val: string | number): string {
  const s = String(val);
  // Prevent CSV formula injection in Excel/Sheets
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function buildBucketScheduleCsv(
  title: string,
  rows: ThreeBucketScheduleRow[]
): string {
  const header = ['Schedule', 'Month', 'FV of Corpus (INR)', 'FV of Withdrawal (INR)', 'Balance (INR)'];
  const lines = [header.map(escapeCsvCell).join(',')];
  for (const row of rows) {
    lines.push(
      [title, row.month, row.fvCorpus, row.fvWithdrawal, row.balance]
        .map(escapeCsvCell)
        .join(',')
    );
  }
  return lines.join('\n');
}

export function buildCombinedCashflowCsv(result: ThreeBucketResult): string {
  const header = [
    'Month',
    'Conventional FV (INR)',
    'Conventional Withdrawal (INR)',
    'Conventional Balance (INR)',
    'Bucket 1 FV (INR)',
    'Bucket 1 Withdrawal (INR)',
    'Bucket 1 Balance (INR)',
    'Bucket 2 FV (INR)',
    'Bucket 2 Withdrawal (INR)',
    'Bucket 2 Balance (INR)',
    'Bucket 3 FV (INR)',
    'Bucket 3 Withdrawal (INR)',
    'Bucket 3 Balance (INR)',
  ];
  const maxRows = Math.max(
    result.conventionalSchedule.length,
    result.bucket1Schedule.length,
    result.bucket2Schedule.length,
    result.bucket3Schedule.length
  );

  const lines = [header.map(escapeCsvCell).join(',')];
  for (let i = 0; i < maxRows; i++) {
    const c = result.conventionalSchedule[i];
    const b1 = result.bucket1Schedule[i];
    const b2 = result.bucket2Schedule[i];
    const b3 = result.bucket3Schedule[i];
    lines.push(
      [
        i,
        c?.fvCorpus ?? '',
        c?.fvWithdrawal ?? '',
        c?.balance ?? '',
        b1?.fvCorpus ?? '',
        b1?.fvWithdrawal ?? '',
        b1?.balance ?? '',
        b2?.fvCorpus ?? '',
        b2?.fvWithdrawal ?? '',
        b2?.balance ?? '',
        b3?.fvCorpus ?? '',
        b3?.fvWithdrawal ?? '',
        b3?.balance ?? '',
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  }
  return lines.join('\n');
}

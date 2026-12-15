import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Info,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { formatINR } from '../../utils/financialMath';
import {
  THREE_BUCKET_DEFAULTS,
  ThreeBucketInput,
  ThreeBucketScheduleRow,
  buildBucketScheduleCsv,
  buildCombinedCashflowCsv,
  calculateThreeBucket,
  numberToIndianWords,
} from '../../utils/threeBucketMath';

type ThreeBucketFormState = Record<keyof ThreeBucketInput, string>;

const BLANK_FORM: ThreeBucketFormState = {
  currentAge: '',
  retirementAge: '',
  investableCorpus: '',
  firstMonthExpenses: '',
  inflationRate: '',
  bucket1Return: '',
  bucket1Allocation: '',
  bucket2Return: '',
  bucket2Allocation: '',
  bucket3Return: '',
  bucket3Allocation: '',
  monthlyGigIncome: '',
  gigIncomeTillAge: '',
  targetYears: '',
};

const SAMPLE_FORM: ThreeBucketFormState = {
  currentAge: String(THREE_BUCKET_DEFAULTS.currentAge),
  retirementAge: String(THREE_BUCKET_DEFAULTS.retirementAge),
  investableCorpus: String(THREE_BUCKET_DEFAULTS.investableCorpus),
  firstMonthExpenses: String(THREE_BUCKET_DEFAULTS.firstMonthExpenses),
  inflationRate: String(THREE_BUCKET_DEFAULTS.inflationRate),
  bucket1Return: String(THREE_BUCKET_DEFAULTS.bucket1Return),
  bucket1Allocation: String(THREE_BUCKET_DEFAULTS.bucket1Allocation),
  bucket2Return: String(THREE_BUCKET_DEFAULTS.bucket2Return),
  bucket2Allocation: String(THREE_BUCKET_DEFAULTS.bucket2Allocation),
  bucket3Return: String(THREE_BUCKET_DEFAULTS.bucket3Return),
  bucket3Allocation: String(THREE_BUCKET_DEFAULTS.bucket3Allocation),
  monthlyGigIncome: String(THREE_BUCKET_DEFAULTS.monthlyGigIncome),
  gigIncomeTillAge: String(THREE_BUCKET_DEFAULTS.gigIncomeTillAge),
  targetYears: String(THREE_BUCKET_DEFAULTS.targetYears),
};

interface NumberFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  prefix?: string;
  suffix?: string;
  step?: string;
  helper?: string;
}

function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 'any',
  helper,
}: NumberFieldProps) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-semibold text-[#1E1E24]">{label}</label>
      <div className="flex items-center rounded-lg border border-gray-200 bg-[#FAFAFB] focus-within:bg-white focus-within:border-[#EC268F] focus-within:ring-2 focus-within:ring-[#EC268F]/15 px-3 py-2 transition-all">
        {prefix && (
          <span className="text-xs font-semibold text-[#606062] mr-1.5 select-none">{prefix}</span>
        )}
        <input
          type="number"
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm font-bold text-[#1E1E24] tabular-nums focus:outline-none"
        />
        {suffix && (
          <span className="text-xs font-semibold text-[#606062] ml-1.5 select-none shrink-0">
            {suffix}
          </span>
        )}
      </div>
      {helper && <p className="text-[11px] text-[#606062] leading-tight">{helper}</p>}
    </div>
  );
}

function triggerCsvDownload(filename: string, csvContent: string) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function ScheduleAccordion({
  title,
  rows,
  csvFileName,
}: {
  title: string;
  rows: ThreeBucketScheduleRow[];
  csvFileName: string;
}) {
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const visibleRows = showAll ? rows : rows.slice(0, 60);

  return (
    <div className="bg-white rounded-xl border border-gray-200/90 overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-gray-50/70 transition-colors">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex items-center gap-2.5 text-left flex-1 min-w-0"
        >
          {open ? (
            <ChevronUp className="w-4 h-4 text-[#EC268F] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#606062] shrink-0" />
          )}
          <span className="text-sm font-bold text-[#1E1E24] truncate">{title}</span>
          <span className="text-xs font-semibold text-[#606062] shrink-0">
            · {rows.length} months
          </span>
        </button>

        <button
          type="button"
          onClick={() => triggerCsvDownload(csvFileName, buildBucketScheduleCsv(title, rows))}
          disabled={rows.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 bg-white hover:border-[#EC268F] text-xs font-semibold text-[#1E1E24] hover:text-[#EC268F] disabled:opacity-40 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Download Schedule
        </button>
      </div>

      {open && rows.length > 0 && (
        <div className="border-t border-gray-100">
          <div className="max-h-96 overflow-auto">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-[#F7F7F9] text-xs uppercase text-[#606062] sticky top-0">
                <tr>
                  <th className="px-5 py-2.5 font-semibold">Month</th>
                  <th className="px-5 py-2.5 font-semibold text-right">FV of Corpus</th>
                  <th className="px-5 py-2.5 font-semibold text-right">FV of Withdrawal</th>
                  <th className="px-5 py-2.5 font-semibold text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 tabular-nums">
                {visibleRows.map((r) => (
                  <tr key={r.month} className="hover:bg-[#FDF2F8]/35">
                    <td className="px-5 py-2 font-semibold text-[#1E1E24]">{r.month}</td>
                    <td className="px-5 py-2 text-right text-[#1E1E24]">
                      {formatINR(r.fvCorpus)}
                    </td>
                    <td className="px-5 py-2 text-right text-[#606062]">
                      {r.fvWithdrawal > 0 ? formatINR(r.fvWithdrawal) : '—'}
                    </td>
                    <td className="px-5 py-2 text-right font-semibold text-[#EC268F]">
                      {r.balance > 0 ? formatINR(r.balance) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length > 60 && (
            <div className="px-5 py-2.5 bg-[#FAFAFB] border-t border-gray-100 flex items-center justify-between text-xs text-[#606062]">
              <span>
                Showing {visibleRows.length} of {rows.length} months
              </span>
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="font-semibold text-[#EC268F] hover:underline"
              >
                {showAll ? 'Show First 60 Months' : `Show All ${rows.length} Months`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function parseField(raw: string): number {
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 0;
}

export function ThreeBucketCalculator() {
  const [form, setForm] = useState<ThreeBucketFormState>(BLANK_FORM);
  const [showNotes, setShowNotes] = useState(false);

  const update = (key: keyof ThreeBucketInput, val: string) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const numericInputs: ThreeBucketInput = useMemo(
    () => ({
      currentAge: parseField(form.currentAge),
      retirementAge: parseField(form.retirementAge),
      investableCorpus: parseField(form.investableCorpus),
      firstMonthExpenses: parseField(form.firstMonthExpenses),
      inflationRate: parseField(form.inflationRate),
      bucket1Return: parseField(form.bucket1Return),
      bucket1Allocation: parseField(form.bucket1Allocation),
      bucket2Return: parseField(form.bucket2Return),
      bucket2Allocation: parseField(form.bucket2Allocation),
      bucket3Return: parseField(form.bucket3Return),
      bucket3Allocation: parseField(form.bucket3Allocation),
      monthlyGigIncome: parseField(form.monthlyGigIncome),
      gigIncomeTillAge: parseField(form.gigIncomeTillAge),
      targetYears: parseField(form.targetYears),
    }),
    [form]
  );

  const result = useMemo(() => calculateThreeBucket(numericInputs), [numericInputs]);
  const hasSimulation = result.totalMonths > 0;
  const hasAnyAllocationInput =
    form.bucket1Allocation !== '' ||
    form.bucket2Allocation !== '' ||
    form.bucket3Allocation !== '';

  const handleLoadSample = () => {
    setForm(SAMPLE_FORM);
  };

  const handleClear = () => {
    setForm(BLANK_FORM);
  };

  const handleEqualSplit = () => {
    setForm((prev) => ({
      ...prev,
      bucket1Allocation: '33.3333',
      bucket2Allocation: '33.3333',
      bucket3Allocation: '33.3333',
    }));
  };

  const totalBarYears = Math.max(0.01, result.totalYears);
  const b1Pct = (result.buckets[0].yearsLasting / totalBarYears) * 100;
  const b2Pct = (result.buckets[1].yearsLasting / totalBarYears) * 100;
  const b3Pct = (result.buckets[2].yearsLasting / totalBarYears) * 100;

  return (
    <div className="space-y-7">
      {/* Top Toolbar */}
      <div className="bg-white rounded-xl border border-gray-200/90 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
            Retirement Planning Toolkit
          </span>
          <h2 className="font-serif text-xl font-bold text-[#1E1E24]">3 Bucket Strategy Calculator</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-[#FAFAFB] hover:border-[#EC268F] text-xs font-semibold text-[#606062] hover:text-[#EC268F] transition-colors"
          >
            <Info className="w-3.5 h-3.5" />
            {showNotes ? 'Hide Notes' : 'Key Notes'}
          </button>
          <button
            type="button"
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:border-[#EC268F] text-xs font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Load Sample Case
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:border-red-400 text-xs font-semibold text-[#606062] hover:text-red-600 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All
          </button>
          <button
            type="button"
            onClick={() =>
              triggerCsvDownload('three-bucket-cashflow.csv', buildCombinedCashflowCsv(result))
            }
            disabled={!hasSimulation}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-xs font-semibold disabled:opacity-40 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download Cashflow
          </button>
        </div>
      </div>

      {showNotes && (
        <div className="bg-[#FDF2F8] rounded-xl border border-[#EC268F]/20 p-5 text-xs text-[#1E1E24] space-y-1.5">
          <p className="font-bold text-[#EC268F] uppercase tracking-wider mb-1">
            Important Points to Remember
          </p>
          <ul className="list-disc pl-4 space-y-1 text-[#606062]">
            <li>Actual expenses in the 1st month of retirement may vary based on commitments.</li>
            <li>
              Supplementary / Gig income represents post-retirement skill monetization and is
              inflation-adjusted directly into Bucket 3 each month.
            </li>
            <li>Deficit appears in red and surplus in green in the Goal vs. Reality section.</li>
            <li>
              This tool is for illustration only; mutual fund investments are subject to market
              risks.
            </li>
          </ul>
        </div>
      )}

      {/* Main Split: Inputs (Left) & Summary/Charts (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Inputs Column */}
        <div className="lg:col-span-5 space-y-5">
          {/* Client Profile */}
          <div className="bg-white rounded-xl border border-gray-200/90 p-5 shadow-xs space-y-4">
            <h3 className="font-serif text-base font-bold text-[#1E1E24] border-b border-gray-100 pb-2.5">
              Client Profile
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label="Current Age"
                value={form.currentAge}
                onChange={(v) => update('currentAge', v)}
                suffix="yrs"
              />
              <NumberField
                label="Retirement Age"
                value={form.retirementAge}
                onChange={(v) => update('retirementAge', v)}
                suffix="yrs"
              />
            </div>
            <NumberField
              label="Investable Corpus at Retirement"
              value={form.investableCorpus}
              onChange={(v) => update('investableCorpus', v)}
              prefix="₹"
              helper={
                form.investableCorpus !== ''
                  ? numberToIndianWords(numericInputs.investableCorpus)
                  : undefined
              }
            />
            <NumberField
              label="1st Month Expenses (Post Retirement)"
              value={form.firstMonthExpenses}
              onChange={(v) => update('firstMonthExpenses', v)}
              prefix="₹"
              helper={
                form.firstMonthExpenses !== ''
                  ? numberToIndianWords(numericInputs.firstMonthExpenses)
                  : undefined
              }
            />
            <NumberField
              label="Inflation Rate"
              value={form.inflationRate}
              onChange={(v) => update('inflationRate', v)}
              step="0.1"
              suffix="%"
            />
          </div>

          {/* Bucket Returns & Allocation */}
          <div className="bg-white rounded-xl border border-gray-200/90 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
              <h3 className="font-serif text-base font-bold text-[#1E1E24]">
                Bucket Returns &amp; Allocation
              </h3>
              <button
                type="button"
                onClick={handleEqualSplit}
                className="text-[11px] font-semibold text-[#EC268F] hover:underline"
              >
                Equal Split (33.3%)
              </button>
            </div>

            <div className="space-y-3">
              <div className="rounded-lg bg-[#FAFAFB] border border-gray-100 p-3 space-y-2">
                <span className="text-xs font-bold text-[#1E1E24]">
                  Bucket 1 — Conservative Hybrid
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <NumberField
                    label="Returns p.a."
                    value={form.bucket1Return}
                    onChange={(v) => update('bucket1Return', v)}
                    step="0.1"
                    suffix="%"
                  />
                  <NumberField
                    label="Allocation"
                    value={form.bucket1Allocation}
                    onChange={(v) => update('bucket1Allocation', v)}
                    step="0.5"
                    suffix="%"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-[#FAFAFB] border border-gray-100 p-3 space-y-2">
                <span className="text-xs font-bold text-[#1E1E24]">
                  Bucket 2 — Aggressive Hybrid
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <NumberField
                    label="Returns p.a."
                    value={form.bucket2Return}
                    onChange={(v) => update('bucket2Return', v)}
                    step="0.1"
                    suffix="%"
                  />
                  <NumberField
                    label="Allocation"
                    value={form.bucket2Allocation}
                    onChange={(v) => update('bucket2Allocation', v)}
                    step="0.5"
                    suffix="%"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-[#FAFAFB] border border-gray-100 p-3 space-y-2">
                <span className="text-xs font-bold text-[#1E1E24]">Bucket 3 — Equity</span>
                <div className="grid grid-cols-2 gap-2.5">
                  <NumberField
                    label="Returns p.a."
                    value={form.bucket3Return}
                    onChange={(v) => update('bucket3Return', v)}
                    step="0.1"
                    suffix="%"
                  />
                  <NumberField
                    label="Allocation"
                    value={form.bucket3Allocation}
                    onChange={(v) => update('bucket3Allocation', v)}
                    step="0.5"
                    suffix="%"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              {!hasAnyAllocationInput ? (
                <span className="text-[#606062] font-medium">
                  Enter bucket allocations totaling 100%
                </span>
              ) : (
                <span
                  className={`font-semibold ${
                    result.isAllocationValid ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  Total allocation: {result.totalAllocationPct.toFixed(1)}%{' '}
                  {result.isAllocationValid ? '✓' : '(must equal 100%)'}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#606062]">
              *Maximum expected return restricted as per SEBI guidelines.
            </p>
          </div>

          {/* Supplementary / Gig Income & Target Longevity */}
          <div className="bg-white rounded-xl border border-gray-200/90 p-5 shadow-xs space-y-4">
            <h3 className="font-serif text-base font-bold text-[#1E1E24] border-b border-gray-100 pb-2.5">
              Supplementary / Gig Income &amp; Horizon
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NumberField
                label="Monthly Gig Income"
                value={form.monthlyGigIncome}
                onChange={(v) => update('monthlyGigIncome', v)}
                prefix="₹"
                helper={
                  form.monthlyGigIncome !== ''
                    ? numberToIndianWords(numericInputs.monthlyGigIncome)
                    : undefined
                }
              />
              <NumberField
                label="Gig Income till Age"
                value={form.gigIncomeTillAge}
                onChange={(v) => update('gigIncomeTillAge', v)}
                suffix="yrs"
                helper={
                  form.gigIncomeTillAge !== '' && form.retirementAge !== ''
                    ? `Duration: ${result.gigDurationMonths} months`
                    : undefined
                }
              />
            </div>
            <p className="text-[11px] text-[#606062]">
              Gig income is inflation-adjusted and credited directly into Bucket 3 each month.
            </p>
            <div className="pt-2 border-t border-gray-100">
              <NumberField
                label="Years you want the corpus to last"
                value={form.targetYears}
                onChange={(v) => update('targetYears', v)}
                suffix="yrs"
                helper="Used to calculate the lump-sum or SIP top-up needed if there is a shortfall."
              />
            </div>
          </div>
        </div>

        {/* Outputs Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Primary Longevity Card */}
          <div className="bg-gradient-to-br from-[#EC268F] to-[#B9176C] text-white rounded-2xl p-6 shadow-md shadow-[#EC268F]/20 space-y-5">
            {!hasSimulation ? (
              <div className="py-6 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/85 block">
                  3-Bucket Retirement Projection
                </span>
                <h3 className="font-serif text-2xl font-bold">
                  Enter Your Numbers to Stress-Test Retirement Longevity
                </h3>
                <p className="text-sm text-white/90 max-w-xl">
                  Fill in your investable corpus, 1st month retirement expenses, and bucket
                  allocations on the left—or load a sample case to see an instant walkthrough.
                </p>
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#EC268F] hover:bg-gray-50 text-xs font-bold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Load Sample Case
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
                      With 3-Bucket Strategy
                    </span>
                    <p className="text-3xl sm:text-4xl font-extrabold tabular-nums mt-1">
                      {result.totalYears.toFixed(1)} yrs
                    </p>
                    <span className="text-xs text-white/85">
                      Expected longevity (incl. gig income)
                    </span>
                  </div>

                  <div className="bg-white/15 rounded-xl p-3.5">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-white/85">
                      Conventional Only
                    </span>
                    <p className="text-2xl font-bold tabular-nums mt-0.5">
                      {result.conventionalYears.toFixed(1)} yrs
                    </p>
                    <span className="text-[11px] text-white/80">Single-asset @ Bucket 1</span>
                  </div>

                  <div className="bg-white/15 rounded-xl p-3.5">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-white/85">
                      Bonus Years
                    </span>
                    <p className="text-2xl font-bold tabular-nums mt-0.5">
                      {result.bonusYears >= 0 ? '+' : ''}
                      {result.bonusYears.toFixed(1)}y
                    </p>
                    <span className="text-[11px] text-white/80">Extra retirement runway</span>
                  </div>
                </div>

                {/* Segmented Longevity Bar */}
                <div className="space-y-2">
                  <div className="h-8 w-full rounded-lg overflow-hidden flex bg-white/15 text-[11px] font-bold">
                    {b1Pct > 0 && (
                      <div
                        title={`Bucket 1 · Conservative: ${result.buckets[0].yearsLasting.toFixed(1)} years`}
                        style={{ width: `${Math.max(b1Pct, 6)}%` }}
                        className="bg-[#606062] text-white flex items-center justify-center px-1.5 truncate border-r border-white/25"
                      >
                        B1 {result.buckets[0].yearsLasting.toFixed(1)}y
                      </div>
                    )}
                    {b2Pct > 0 && (
                      <div
                        title={`Bucket 2 · Aggressive: ${result.buckets[1].yearsLasting.toFixed(1)} years`}
                        style={{ width: `${Math.max(b2Pct, 8)}%` }}
                        className="bg-white text-[#EC268F] flex items-center justify-center px-1.5 truncate border-r border-[#EC268F]/20"
                      >
                        B2 {result.buckets[1].yearsLasting.toFixed(1)}y
                      </div>
                    )}
                    {b3Pct > 0 && (
                      <div
                        title={`Bucket 3 · Equity: ${result.buckets[2].yearsLasting.toFixed(1)} years`}
                        style={{ width: `${Math.max(b3Pct, 10)}%` }}
                        className="bg-[#1E1E24] text-white flex items-center justify-center px-1.5 truncate"
                      >
                        B3 {result.buckets[2].yearsLasting.toFixed(1)}y
                      </div>
                    )}
                  </div>
                </div>

                {/* Bucket Allocation Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {result.buckets.map((b) => (
                    <div key={b.id} className="bg-white text-[#1E1E24] rounded-xl p-3.5">
                      <span className="text-[11px] font-semibold text-[#606062] block">
                        {b.shortLabel}
                      </span>
                      <span className="text-base font-extrabold tabular-nums mt-0.5 block">
                        {formatINR(b.allocationAmount)}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Goal vs. Reality */}
          {hasSimulation && numericInputs.targetYears > 0 && (
            <div className="bg-white rounded-xl border border-gray-200/90 p-6 shadow-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#1E1E24]">
                Goal vs. Reality (Target {numericInputs.targetYears} Years)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg bg-[#FAFAFB] border border-gray-100 p-4">
                  <span className="text-[11px] font-semibold text-[#606062]">
                    Original Accumulated Corpus
                  </span>
                  <p className="text-lg font-extrabold text-[#1E1E24] tabular-nums mt-1">
                    {formatINR(numericInputs.investableCorpus)}
                  </p>
                  <span className="text-[11px] text-[#606062] block mt-0.5">
                    {numberToIndianWords(numericInputs.investableCorpus)}
                  </span>
                </div>

                <div className="rounded-lg bg-[#FAFAFB] border border-gray-100 p-4">
                  <span className="text-[11px] font-semibold text-[#606062]">
                    Corpus Needed for {numericInputs.targetYears} yrs
                  </span>
                  <p className="text-lg font-extrabold text-[#1E1E24] tabular-nums mt-1">
                    {formatINR(result.corpusNeededForTarget)}
                  </p>
                  <span className="text-[11px] text-[#606062] block mt-0.5">
                    {numberToIndianWords(result.corpusNeededForTarget)}
                  </span>
                </div>

                <div
                  className={`rounded-lg border p-4 ${
                    result.isSurplus
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold uppercase ${
                      result.isSurplus ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    {result.isSurplus ? 'Surplus' : 'Deficit'}
                  </span>
                  <p
                    className={`text-lg font-extrabold tabular-nums mt-1 ${
                      result.isSurplus ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {result.isSurplus ? '+ ' : '− '}
                    {formatINR(Math.abs(result.surplusOrDeficit))}
                  </p>
                  <span
                    className={`text-[11px] block mt-0.5 ${
                      result.isSurplus ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    {numberToIndianWords(Math.abs(result.surplusOrDeficit))}
                  </span>
                </div>
              </div>

              {result.isSurplus ? (
                <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-800 bg-emerald-50/70 border border-emerald-200/70 rounded-lg px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Your corpus is already sufficient to last {numericInputs.targetYears} years with
                  this strategy.
                </div>
              ) : (
                <div className="bg-[#FDF2F8] border border-[#EC268F]/25 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                    <AlertCircle className="w-4 h-4" />
                    Equity Investment Required to Make Up the Deficit
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg border border-gray-200/80 p-3.5">
                      <span className="text-[11px] text-[#606062] block">
                        Lumpsum today (grows {numericInputs.bucket3Return.toFixed(1)}% p.a. for{' '}
                        {result.yearsToRetirement} yrs)
                      </span>
                      <p className="text-base font-extrabold text-[#1E1E24] tabular-nums mt-1">
                        {formatINR(result.deficitLumpSumToday)}
                      </p>
                      <span className="text-[11px] text-[#606062]">
                        {numberToIndianWords(result.deficitLumpSumToday)}
                      </span>
                    </div>
                    <div className="bg-white rounded-lg border border-gray-200/80 p-3.5">
                      <span className="text-[11px] text-[#606062] block">
                        Monthly SIP (for {Math.max(12, result.yearsToRetirement * 12)} months)
                      </span>
                      <p className="text-base font-extrabold text-[#EC268F] tabular-nums mt-1">
                        {formatINR(result.deficitMonthlySIP)}
                      </p>
                      <span className="text-[11px] text-[#606062]">
                        {numberToIndianWords(result.deficitMonthlySIP)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Per-Bucket Details Table */}
          <div className="bg-white rounded-xl border border-gray-200/90 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 border-b border-gray-100">
              <h3 className="font-serif text-base font-bold text-[#1E1E24]">Per-Bucket Details</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#F7F7F9] text-[#606062] uppercase">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Scheme</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Returns p.a.</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Alloc</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Alloc Amt</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Returns p.m.</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Real p.a.</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Real p.m.</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Lasting</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 tabular-nums">
                  {result.buckets.map((b) => (
                    <tr key={b.id} className="hover:bg-[#FDF2F8]/35">
                      <td className="px-4 py-2.5 font-semibold text-[#1E1E24] whitespace-nowrap">
                        {b.name}
                      </td>
                      <td className="px-3 py-2.5 text-right">{b.returnPA.toFixed(2)}%</td>
                      <td className="px-3 py-2.5 text-right">{b.allocationPct.toFixed(2)}%</td>
                      <td className="px-3 py-2.5 text-right font-semibold text-[#1E1E24]">
                        {formatINR(b.allocationAmount)}
                      </td>
                      <td className="px-3 py-2.5 text-right">{b.returnPM.toFixed(4)}%</td>
                      <td className="px-3 py-2.5 text-right">{b.realReturnPA.toFixed(4)}%</td>
                      <td className="px-3 py-2.5 text-right">{b.realReturnPM.toFixed(4)}%</td>
                      <td className="px-4 py-2.5 text-right font-bold text-[#EC268F]">
                        {b.yearsLasting.toFixed(1)}y
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Month-by-Month Schedules */}
      {hasSimulation && (
        <div className="space-y-3">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1E1E24]">Month-by-Month Schedules</h3>
            <p className="text-xs text-[#606062] mt-0.5">
              Expand any bucket to inspect exact future value, inflation-adjusted withdrawal, and
              remaining balance by month.
            </p>
          </div>

          <ScheduleAccordion
            title="Conventional (single asset @ Bucket-1 return)"
            rows={result.conventionalSchedule}
            csvFileName="conventional-schedule.csv"
          />
          <ScheduleAccordion
            title="Bucket 1 — Conservative Hybrid"
            rows={result.bucket1Schedule}
            csvFileName="bucket-1-conservative.csv"
          />
          <ScheduleAccordion
            title="Bucket 2 — Aggressive Hybrid"
            rows={result.bucket2Schedule}
            csvFileName="bucket-2-aggressive.csv"
          />
          <ScheduleAccordion
            title="Bucket 3 — Equity (with gig income)"
            rows={result.bucket3Schedule}
            csvFileName="bucket-3-equity.csv"
          />
        </div>
      )}
    </div>
  );
}

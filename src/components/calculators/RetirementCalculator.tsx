import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, TrendingUp } from 'lucide-react';
import { calculateRetirement, formatINR, formatINRCompact } from '../../utils/financialMath';
import { SliderInput } from './SliderInput';
import { GrowthChart } from './GrowthChart';

const DEFAULTS = {
  currentAge: 30,
  retirementAge: 60,
  monthlyExpenseNow: 30000,
  inflationRate: 6,
  currentMonthlySavings: 5000,
  existingCorpus: 100000,
  preRetirementReturn: 12,
  postRetirementReturn: 7,
  lifeExpectancy: 80,
};

export function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState(DEFAULTS.currentAge);
  const [retirementAge, setRetirementAge] = useState(DEFAULTS.retirementAge);
  const [monthlyExpenseNow, setMonthlyExpenseNow] = useState(DEFAULTS.monthlyExpenseNow);
  const [inflationRate, setInflationRate] = useState(DEFAULTS.inflationRate);
  const [currentMonthlySavings, setCurrentMonthlySavings] = useState(
    DEFAULTS.currentMonthlySavings
  );
  const [existingCorpus, setExistingCorpus] = useState(DEFAULTS.existingCorpus);
  const [preRetirementReturn, setPreRetirementReturn] = useState(DEFAULTS.preRetirementReturn);
  const [postRetirementReturn, setPostRetirementReturn] = useState(DEFAULTS.postRetirementReturn);
  const [lifeExpectancy, setLifeExpectancy] = useState(DEFAULTS.lifeExpectancy);

  const safeRetAge = Math.max(currentAge + 1, retirementAge);
  const safeLifeExp = Math.max(safeRetAge + 1, lifeExpectancy);

  const result = useMemo(
    () =>
      calculateRetirement({
        currentAge,
        retirementAge: safeRetAge,
        monthlyExpenseNow,
        inflationRate,
        currentMonthlySavings,
        existingCorpus,
        preRetirementReturn,
        postRetirementReturn,
        lifeExpectancy: safeLifeExp,
      }),
    [
      currentAge,
      safeRetAge,
      monthlyExpenseNow,
      inflationRate,
      currentMonthlySavings,
      existingCorpus,
      preRetirementReturn,
      postRetirementReturn,
      safeLifeExp,
    ]
  );

  const reset = () => {
    setCurrentAge(DEFAULTS.currentAge);
    setRetirementAge(DEFAULTS.retirementAge);
    setMonthlyExpenseNow(DEFAULTS.monthlyExpenseNow);
    setInflationRate(DEFAULTS.inflationRate);
    setCurrentMonthlySavings(DEFAULTS.currentMonthlySavings);
    setExistingCorpus(DEFAULTS.existingCorpus);
    setPreRetirementReturn(DEFAULTS.preRetirementReturn);
    setPostRetirementReturn(DEFAULTS.postRetirementReturn);
    setLifeExpectancy(DEFAULTS.lifeExpectancy);
  };

  const progressPct =
    result.corpusRequired > 0
      ? Math.min(100, Math.round((result.projectedCorpus / result.corpusRequired) * 100))
      : 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Controls */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1E1E24]">Retirement Inputs</h2>
            <p className="text-xs text-[#606062] mt-1">
              Plan sufficient savings to sustain your post-retirement household expenses.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#606062] hover:text-[#EC268F] px-2.5 py-1.5 rounded-lg hover:bg-[#FDF2F8] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <SliderInput
          label="Your Current Age"
          value={currentAge}
          min={18}
          max={70}
          step={1}
          suffix="Yrs"
          minLabel="18 Yrs"
          maxLabel="70 Yrs"
          onChange={(val) => {
            setCurrentAge(val);
            if (retirementAge <= val) setRetirementAge(Math.min(80, val + 1));
          }}
        />

        <SliderInput
          label="Your Retirement Age"
          value={safeRetAge}
          min={Math.max(26, currentAge + 1)}
          max={80}
          step={1}
          suffix="Yrs"
          minLabel={`${Math.max(26, currentAge + 1)} Yrs`}
          maxLabel="80 Yrs"
          onChange={(val) => {
            setRetirementAge(val);
            if (lifeExpectancy <= val) setLifeExpectancy(Math.min(100, val + 1));
          }}
        />

        <SliderInput
          label="Life Expectancy"
          value={safeLifeExp}
          min={Math.max(70, safeRetAge + 1)}
          max={100}
          step={1}
          suffix="Yrs"
          minLabel={`${Math.max(70, safeRetAge + 1)} Yrs`}
          maxLabel="100 Yrs"
          onChange={setLifeExpectancy}
        />

        <SliderInput
          label="Current Monthly Household Expenses"
          value={monthlyExpenseNow}
          min={1000}
          max={1000000}
          step={1000}
          prefix="₹"
          minLabel="₹1,000"
          maxLabel="₹10,00,000"
          onChange={setMonthlyExpenseNow}
        />

        <SliderInput
          label="Current Monthly Savings"
          value={currentMonthlySavings}
          min={0}
          max={2500000}
          step={1000}
          prefix="₹"
          minLabel="₹0"
          maxLabel="₹25,00,000"
          onChange={setCurrentMonthlySavings}
        />

        <SliderInput
          label="Existing Retirement Savings"
          value={existingCorpus}
          min={0}
          max={100000000}
          step={50000}
          prefix="₹"
          minLabel="₹0"
          maxLabel="₹10 Cr"
          onChange={setExistingCorpus}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-gray-100">
          <SliderInput
            label="Inflation Rate"
            value={inflationRate}
            min={0}
            max={15}
            step={0.1}
            suffix="%"
            onChange={setInflationRate}
          />
          <SliderInput
            label="Pre-Ret Return"
            value={preRetirementReturn}
            min={1}
            max={25}
            step={0.5}
            suffix="%"
            onChange={setPreRetirementReturn}
          />
          <SliderInput
            label="Post-Ret Return"
            value={postRetirementReturn}
            min={1}
            max={20}
            step={0.5}
            suffix="%"
            onChange={setPostRetirementReturn}
          />
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-7 space-y-6">
        {/* Primary KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-[#EC268F] to-[#C81B78] text-white rounded-2xl p-6 shadow-md shadow-[#EC268F]/20">
            <span className="text-xs font-medium uppercase tracking-wider text-white/85">
              Target Retirement Corpus (Age {safeRetAge})
            </span>
            <p className="text-3xl font-extrabold tabular-nums mt-1.5">
              {formatINR(result.corpusRequired)}
            </p>
            <p className="text-xs text-white/90 mt-2">
              To fund {result.yearsInRetirement} years of post-retirement expenses starting at{' '}
              <span className="font-bold">{formatINR(result.monthlyExpenseAtRetirement)}/mo</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#606062]">
              Projected Corpus From Current Plan
            </span>
            <p className="text-3xl font-extrabold text-[#1E1E24] tabular-nums mt-1.5">
              {formatINR(result.projectedCorpus)}
            </p>
            <div className="mt-3">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-[#606062]">Goal Readiness</span>
                <span className="text-[#EC268F]">{progressPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#EC268F] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Actionable Recommendation Banner */}
        {result.shortfall > 0 ? (
          <div className="bg-[#FDF2F8] border border-[#EC268F]/25 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <TrendingUp className="w-4 h-4" />
                Action Plan to Bridge Shortfall ({formatINRCompact(result.shortfall)})
              </div>
              <p className="text-sm text-[#1E1E24]">
                Add an extra monthly SIP of{' '}
                <span className="font-extrabold text-[#EC268F]">
                  {formatINR(result.additionalMonthlySIPRequired)}
                </span>{' '}
                (total {formatINR(result.totalMonthlySavingsRequired)}/mo) or invest a lump sum of{' '}
                <span className="font-bold">{formatINR(result.lumpSumRequiredToday)}</span> today.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="text-sm font-bold text-emerald-900">
                You are on track with a projected surplus of {formatINR(result.surplus)}!
              </p>
              <p className="text-xs text-emerald-800 mt-0.5">
                Your existing savings ({formatINRCompact(result.fvExistingCorpus)}) and monthly SIPs (
                {formatINRCompact(result.fvCurrentSavings)}) comfortably exceed your target corpus.
              </p>
            </div>
          </div>
        )}

        {/* Key Figures Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl border border-gray-200/80 p-4">
            <span className="text-[11px] font-medium text-[#606062]">Years to Retire</span>
            <p className="text-lg font-bold text-[#1E1E24] tabular-nums mt-0.5">
              {result.yearsToRetirement} yrs
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200/80 p-4">
            <span className="text-[11px] font-medium text-[#606062]">Monthly Exp. @ {safeRetAge}</span>
            <p className="text-lg font-bold text-[#1E1E24] tabular-nums mt-0.5">
              {formatINRCompact(result.monthlyExpenseAtRetirement)}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200/80 p-4">
            <span className="text-[11px] font-medium text-[#606062]">FV of Existing</span>
            <p className="text-lg font-bold text-[#1E1E24] tabular-nums mt-0.5">
              {formatINRCompact(result.fvExistingCorpus)}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200/80 p-4">
            <span className="text-[11px] font-medium text-[#606062]">FV of Monthly SIP</span>
            <p className="text-lg font-bold text-[#1E1E24] tabular-nums mt-0.5">
              {formatINRCompact(result.fvCurrentSavings)}
            </p>
          </div>
        </div>

        {/* Accumulation Chart */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm">
          <h3 className="font-serif text-base font-bold text-[#1E1E24] mb-4">
            Corpus Accumulation vs. Target Requirement
          </h3>
          <GrowthChart
            data={result.timeline.map((pt) => ({
              label: `Age ${pt.age}`,
              values: {
                projected: pt.projectedCorpus,
                target: pt.targetNeededAtRet,
              },
            }))}
            series={[
              { key: 'projected', label: 'Projected Corpus', color: '#EC268F' },
              { key: 'target', label: 'Required Target', color: '#606062', dashed: true },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

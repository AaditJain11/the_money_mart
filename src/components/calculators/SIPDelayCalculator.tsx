import { useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { calculateSIPDelay, formatINR, formatINRCompact } from '../../utils/financialMath';
import { SliderInput } from './SliderInput';
import { GrowthChart } from './GrowthChart';

const DEFAULTS = {
  monthlyInvestment: 5000,
  years: 5,
  annualReturnRate: 12,
  delayMonths: 6,
};

export function SIPDelayCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(DEFAULTS.monthlyInvestment);
  const [years, setYears] = useState(DEFAULTS.years);
  const [annualReturnRate, setAnnualReturnRate] = useState(DEFAULTS.annualReturnRate);
  const [delayMonths, setDelayMonths] = useState(DEFAULTS.delayMonths);

  const maxAllowedDelay = Math.min(120, Math.max(1, years * 12 - 1));
  const safeDelay = Math.min(delayMonths, maxAllowedDelay);

  const result = useMemo(
    () =>
      calculateSIPDelay({
        monthlyInvestment,
        years,
        annualReturnRate,
        delayMonths: safeDelay,
      }),
    [monthlyInvestment, years, annualReturnRate, safeDelay]
  );

  const reset = () => {
    setMonthlyInvestment(DEFAULTS.monthlyInvestment);
    setYears(DEFAULTS.years);
    setAnnualReturnRate(DEFAULTS.annualReturnRate);
    setDelayMonths(DEFAULTS.delayMonths);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Controls */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm space-y-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1E1E24]">SIP Delay Parameters</h2>
            <p className="text-xs text-[#606062] mt-1">
              Illustrates how much wealth you stand to lose if you delay starting your SIP.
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
          label="Monthly Investment"
          value={monthlyInvestment}
          min={2000}
          max={1000000}
          step={1000}
          prefix="₹"
          minLabel="₹2,000"
          maxLabel="₹10,00,000"
          onChange={setMonthlyInvestment}
        />

        <SliderInput
          label="Investment Period"
          value={years}
          min={1}
          max={30}
          step={1}
          suffix="Yrs"
          minLabel="1 Yr"
          maxLabel="30 Yrs"
          onChange={(val) => {
            setYears(val);
            if (delayMonths >= val * 12) {
              setDelayMonths(Math.max(1, val * 12 - 1));
            }
          }}
        />

        <SliderInput
          label="Expected Rate of Return (p.a.)"
          value={annualReturnRate}
          min={1}
          max={30}
          step={0.1}
          suffix="%"
          minLabel="1%"
          maxLabel="30%"
          onChange={setAnnualReturnRate}
        />

        <SliderInput
          label="Delay in Starting SIP"
          value={safeDelay}
          min={1}
          max={maxAllowedDelay}
          step={1}
          suffix="Mo"
          minLabel="1 Mo"
          maxLabel={`${maxAllowedDelay} Mo`}
          onChange={setDelayMonths}
        />
      </div>

      {/* Output Panel */}
      <div className="lg:col-span-7 space-y-6">
        {/* Highlighted Cost of Delay */}
        <div className="bg-gradient-to-br from-[#EC268F] to-[#B9176C] text-white rounded-2xl p-6 shadow-md shadow-[#EC268F]/20">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/90">
                <AlertTriangle className="w-4 h-4" />
                Total Cost of {safeDelay}-Month Delay
              </span>
              <p className="text-3xl sm:text-4xl font-extrabold tabular-nums mt-2">
                {formatINR(result.costOfDelay)}
              </p>
              <p className="text-xs sm:text-sm text-white/90 mt-2">
                Includes {formatINR(result.missedPrincipal)} in missed installments and{' '}
                <span className="font-bold underline decoration-white/60">
                  {formatINR(result.missedCompounding)}
                </span>{' '}
                in lost compounding growth.
              </p>
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border-2 border-[#EC268F]/30 p-5 shadow-sm">
            <span className="inline-block px-2.5 py-1 rounded-md bg-[#FDF2F8] text-[#EC268F] text-xs font-bold">
              If Started Today
            </span>
            <p className="text-2xl font-extrabold text-[#1E1E24] tabular-nums mt-3">
              {formatINR(result.futureValueToday)}
            </p>
            <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-xs text-[#606062] tabular-nums">
              <div className="flex justify-between">
                <span>Active Months</span>
                <span className="font-semibold text-[#1E1E24]">{result.totalMonths} mo</span>
              </div>
              <div className="flex justify-between">
                <span>Amount Invested</span>
                <span className="font-semibold text-[#1E1E24]">
                  {formatINR(result.investedToday)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm">
            <span className="inline-block px-2.5 py-1 rounded-md bg-gray-100 text-[#606062] text-xs font-bold">
              If Delayed by {safeDelay} Months
            </span>
            <p className="text-2xl font-extrabold text-[#606062] tabular-nums mt-3">
              {formatINR(result.futureValueDelayed)}
            </p>
            <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-xs text-[#606062] tabular-nums">
              <div className="flex justify-between">
                <span>Active Months</span>
                <span className="font-semibold text-[#1E1E24]">
                  {result.totalMonths - result.effectiveDelayMonths} mo
                </span>
              </div>
              <div className="flex justify-between">
                <span>Amount Invested</span>
                <span className="font-semibold text-[#1E1E24]">
                  {formatINR(result.investedDelayed)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Chart */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-base font-bold text-[#1E1E24]">
              Wealth Gap Over {years} Years
            </h3>
            <span className="text-xs font-semibold text-[#EC268F]">
              Gap: {formatINRCompact(result.costOfDelay)}
            </span>
          </div>
          <GrowthChart
            data={result.schedule.map((pt) => ({
              label: `Yr ${pt.year}`,
              values: { today: pt.todayValue, delayed: pt.delayedValue },
            }))}
            series={[
              { key: 'today', label: 'Start Today', color: '#EC268F' },
              { key: 'delayed', label: `Delayed ${safeDelay} Mo`, color: '#606062', dashed: true },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

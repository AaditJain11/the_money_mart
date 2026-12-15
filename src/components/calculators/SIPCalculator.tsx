import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { calculateSIP, formatINR, formatINRCompact } from '../../utils/financialMath';
import { SliderInput } from './SliderInput';
import { DonutChart } from './DonutChart';
import { GrowthChart } from './GrowthChart';

const DEFAULTS = {
  monthlyInvestment: 15000,
  years: 15,
  annualReturnRate: 15,
};

export function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(DEFAULTS.monthlyInvestment);
  const [years, setYears] = useState(DEFAULTS.years);
  const [annualReturnRate, setAnnualReturnRate] = useState(DEFAULTS.annualReturnRate);
  const [showTable, setShowTable] = useState(false);

  const result = useMemo(
    () => calculateSIP({ monthlyInvestment, years, annualReturnRate }),
    [monthlyInvestment, years, annualReturnRate]
  );

  const reset = () => {
    setMonthlyInvestment(DEFAULTS.monthlyInvestment);
    setYears(DEFAULTS.years);
    setAnnualReturnRate(DEFAULTS.annualReturnRate);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm space-y-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#1E1E24]">SIP Parameters</h2>
              <p className="text-xs text-[#606062] mt-1">
                See how much wealth you can create by making regular monthly investments.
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
            min={500}
            max={1000000}
            step={500}
            prefix="₹"
            minLabel="₹500"
            maxLabel="₹10,00,000"
            onChange={setMonthlyInvestment}
          />

          <SliderInput
            label="Investment Period"
            value={years}
            min={1}
            max={60}
            step={1}
            suffix="Yrs"
            minLabel="1 Yr"
            maxLabel="60 Yrs"
            onChange={setYears}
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

          {/* Quick presets */}
          <div className="pt-2 border-t border-gray-100">
            <span className="text-xs font-semibold text-[#606062] block mb-2">Quick Horizons</span>
            <div className="flex flex-wrap gap-2">
              {[5, 10, 15, 20, 25].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYears(yr)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    years === yr
                      ? 'bg-[#EC268F] text-white'
                      : 'bg-[#F7F7F9] text-[#606062] hover:text-[#EC268F]'
                  }`}
                >
                  {yr} Years
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results & Charts Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-[#EC268F] to-[#C81B78] text-white rounded-2xl p-5 shadow-md shadow-[#EC268F]/20">
              <span className="text-xs font-medium uppercase tracking-wider text-white/85">
                Projected Corpus
              </span>
              <p className="text-2xl font-extrabold tabular-nums mt-1.5">
                {formatINR(result.futureValue)}
              </p>
              <span className="text-xs text-white/85 mt-1 inline-block">
                {result.wealthMultiplier.toFixed(2)}x of invested amount
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#606062]">
                Total Invested
              </span>
              <p className="text-xl font-bold text-[#1E1E24] tabular-nums mt-1.5">
                {formatINR(result.totalInvested)}
              </p>
              <span className="text-xs text-[#606062] mt-1 inline-block">
                {years * 12} monthly installments
              </span>
            </div>

            <div className="bg-[#FDF2F8] rounded-2xl border border-[#EC268F]/20 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                Wealth Gained
              </span>
              <p className="text-xl font-bold text-[#1E1E24] tabular-nums mt-1.5">
                {formatINR(result.wealthGained)}
              </p>
              <span className="text-xs text-[#606062] mt-1 inline-block">
                Estimated compounding return
              </span>
            </div>
          </div>

          {/* Donut Breakdown */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm">
            <h3 className="font-serif text-base font-bold text-[#1E1E24] mb-4">
              Invested vs. Wealth Gained
            </h3>
            <DonutChart
              centerLabel="Total Value"
              centerValue={result.futureValue}
              segments={[
                { label: 'Total Invested', value: result.totalInvested, color: '#606062' },
                { label: 'Wealth Gained', value: result.wealthGained, color: '#EC268F' },
              ]}
            />
          </div>

          {/* Growth Trajectory */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm">
            <h3 className="font-serif text-base font-bold text-[#1E1E24] mb-4">
              Year-by-Year Wealth Trajectory
            </h3>
            <GrowthChart
              data={result.schedule.map((pt) => ({
                label: `Yr ${pt.year}`,
                values: { value: pt.value, invested: pt.invested },
              }))}
              series={[
                { key: 'value', label: 'Projected Value', color: '#EC268F' },
                { key: 'invested', label: 'Amount Invested', color: '#606062', dashed: true },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Expandable Year-by-Year Table */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
        >
          <div>
            <h3 className="font-serif text-base font-bold text-[#1E1E24]">Year-by-Year SIP Schedule</h3>
            <p className="text-xs text-[#606062]">
              Detailed breakdown of cumulative investment and compounding value across {years} years
            </p>
          </div>
          {showTable ? (
            <ChevronUp className="w-5 h-5 text-[#EC268F]" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#606062]" />
          )}
        </button>

        {showTable && (
          <div className="overflow-x-auto border-t border-gray-100">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7F7F9] text-xs uppercase text-[#606062]">
                <tr>
                  <th className="px-6 py-3 font-semibold">Year</th>
                  <th className="px-6 py-3 font-semibold text-right">Total Invested</th>
                  <th className="px-6 py-3 font-semibold text-right">Estimated Gain</th>
                  <th className="px-6 py-3 font-semibold text-right">End Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 tabular-nums">
                {result.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-[#FDF2F8]/40">
                    <td className="px-6 py-3 font-semibold text-[#1E1E24]">Year {row.year}</td>
                    <td className="px-6 py-3 text-right text-[#606062]">
                      {formatINR(row.invested)}
                    </td>
                    <td className="px-6 py-3 text-right text-emerald-700 font-medium">
                      +{formatINR(row.gain)} ({formatINRCompact(row.gain)})
                    </td>
                    <td className="px-6 py-3 text-right font-bold text-[#EC268F]">
                      {formatINR(row.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

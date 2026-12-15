import { useMemo, useState } from 'react';
import { CheckCircle2, GraduationCap, RotateCcw } from 'lucide-react';
import { calculateEducation, formatINR, formatINRCompact } from '../../utils/financialMath';
import { SliderInput } from './SliderInput';
import { DonutChart } from './DonutChart';

const DEFAULTS = {
  childAge: 8,
  collegeAge: 18,
  durationYears: 5,
  currentAnnualCost: 200000,
  existingSavings: 0,
  expectedReturn: 12,
  inflationRate: 6,
};

export function EducationCalculator() {
  const [childAge, setChildAge] = useState(DEFAULTS.childAge);
  const [collegeAge, setCollegeAge] = useState(DEFAULTS.collegeAge);
  const [durationYears, setDurationYears] = useState(DEFAULTS.durationYears);
  const [currentAnnualCost, setCurrentAnnualCost] = useState(DEFAULTS.currentAnnualCost);
  const [existingSavings, setExistingSavings] = useState(DEFAULTS.existingSavings);
  const [expectedReturn, setExpectedReturn] = useState(DEFAULTS.expectedReturn);
  const [inflationRate, setInflationRate] = useState(DEFAULTS.inflationRate);

  const safeCollegeAge = Math.max(childAge + 1, collegeAge);

  const result = useMemo(
    () =>
      calculateEducation({
        childAge,
        collegeAge: safeCollegeAge,
        durationYears,
        currentAnnualCost,
        existingSavings,
        expectedReturn,
        inflationRate,
      }),
    [
      childAge,
      safeCollegeAge,
      durationYears,
      currentAnnualCost,
      existingSavings,
      expectedReturn,
      inflationRate,
    ]
  );

  const reset = () => {
    setChildAge(DEFAULTS.childAge);
    setCollegeAge(DEFAULTS.collegeAge);
    setDurationYears(DEFAULTS.durationYears);
    setCurrentAnnualCost(DEFAULTS.currentAnnualCost);
    setExistingSavings(DEFAULTS.existingSavings);
    setExpectedReturn(DEFAULTS.expectedReturn);
    setInflationRate(DEFAULTS.inflationRate);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#1E1E24]">Education Planner</h2>
              <p className="text-xs text-[#606062] mt-1">
                Estimate inflation-adjusted higher education expenses and monthly SIP required.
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
            label="Child's Current Age"
            value={childAge}
            min={0}
            max={24}
            step={1}
            suffix="Yrs"
            minLabel="0 Yrs"
            maxLabel="24 Yrs"
            onChange={(val) => {
              setChildAge(val);
              if (collegeAge <= val) setCollegeAge(Math.min(25, val + 1));
            }}
          />

          <SliderInput
            label="Age When Joining College"
            value={safeCollegeAge}
            min={Math.max(16, childAge + 1)}
            max={25}
            step={1}
            suffix="Yrs"
            minLabel={`${Math.max(16, childAge + 1)} Yrs`}
            maxLabel="25 Yrs"
            onChange={setCollegeAge}
          />

          <SliderInput
            label="Duration of Education"
            value={durationYears}
            min={1}
            max={20}
            step={1}
            suffix="Yrs"
            minLabel="1 Yr"
            maxLabel="20 Yrs"
            onChange={setDurationYears}
          />

          <SliderInput
            label="Approx. Current Annual Cost"
            value={currentAnnualCost}
            min={100000}
            max={10000000}
            step={50000}
            prefix="₹"
            minLabel="₹1,00,000"
            maxLabel="₹1 Cr"
            onChange={setCurrentAnnualCost}
          />

          <SliderInput
            label="Existing Education Savings"
            value={existingSavings}
            min={0}
            max={10000000}
            step={50000}
            prefix="₹"
            minLabel="₹0"
            maxLabel="₹1 Cr"
            onChange={setExistingSavings}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
            <SliderInput
              label="Expected Return"
              value={expectedReturn}
              min={0}
              max={30}
              step={0.5}
              suffix="%"
              onChange={setExpectedReturn}
            />
            <SliderInput
              label="Education Inflation"
              value={inflationRate}
              min={0}
              max={15}
              step={0.1}
              suffix="%"
              onChange={setInflationRate}
            />
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-[#EC268F] to-[#C81B78] text-white rounded-2xl p-6 shadow-md shadow-[#EC268F]/20">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-white/85">
                <GraduationCap className="w-4 h-4" />
                Monthly SIP Required
              </span>
              <p className="text-3xl font-extrabold tabular-nums mt-2">
                {formatINR(result.monthlySIPRequired)}
                <span className="text-sm font-medium text-white/85">/mo</span>
              </p>
              <p className="text-xs text-white/90 mt-2">
                Or invest <span className="font-bold">{formatINR(result.lumpSumRequiredToday)}</span>{' '}
                lump sum today for {result.yearsToCollege} years.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#606062]">
                Corpus Needed @ Age {safeCollegeAge}
              </span>
              <p className="text-3xl font-extrabold text-[#1E1E24] tabular-nums mt-2">
                {formatINR(result.corpusNeededAtCollegeStart)}
              </p>
              <p className="text-xs text-[#606062] mt-2">
                Total inflated fees across {durationYears} yrs:{' '}
                <span className="font-semibold text-[#1E1E24]">
                  {formatINRCompact(result.totalInflatedCost)}
                </span>
              </p>
            </div>
          </div>

          {result.netCorpusGap === 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <p className="text-sm font-semibold text-emerald-900">
                Your existing savings will grow to {formatINR(result.fvExistingSavings)}, fully
                covering your child's college fund with a surplus of {formatINR(result.surplus)}!
              </p>
            </div>
          )}

          {/* Breakdown Donut */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm">
            <h3 className="font-serif text-base font-bold text-[#1E1E24] mb-4">
              Funding Breakdown at College Entry (Age {safeCollegeAge})
            </h3>
            <DonutChart
              centerLabel="Target Corpus"
              centerValue={result.corpusNeededAtCollegeStart}
              segments={[
                {
                  label: 'FV of Existing Savings',
                  value: Math.min(result.fvExistingSavings, result.corpusNeededAtCollegeStart),
                  color: '#606062',
                },
                {
                  label: 'New Corpus to Build',
                  value: result.netCorpusGap,
                  color: '#EC268F',
                },
              ]}
            />
          </div>

          {/* Year-by-Year College Fee Schedule */}
          <div className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-serif text-base font-bold text-[#1E1E24]">
                Projected Annual College Costs ({inflationRate}% Inflation)
              </h3>
              <span className="text-xs font-semibold text-[#606062]">
                Today's total: {formatINRCompact(result.totalCurrentCost)}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F7F9] text-xs uppercase text-[#606062]">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Study Year</th>
                    <th className="px-6 py-3 font-semibold">Child Age</th>
                    <th className="px-6 py-3 font-semibold text-right">Projected Annual Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 tabular-nums">
                  {result.collegeSchedule.map((row) => (
                    <tr key={row.studyYear} className="hover:bg-[#FDF2F8]/40">
                      <td className="px-6 py-3 font-semibold text-[#1E1E24]">
                        Year {row.studyYear}
                      </td>
                      <td className="px-6 py-3 text-[#606062]">{row.childAge} yrs</td>
                      <td className="px-6 py-3 text-right font-bold text-[#EC268F]">
                        {formatINR(row.inflatedCost)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

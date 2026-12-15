import { useEffect, useState } from 'react';

export function CompoundingLiveGraphic() {
  const [activeStep, setActiveStep] = useState(3);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const milestones = [
    { label: 'Year 5', x: 76, y: 102, note: 'Foundation' },
    { label: 'Year 10', x: 152, y: 80, note: 'Momentum' },
    { label: 'Year 15', x: 228, y: 50, note: 'Compounding' },
    { label: 'Year 20', x: 304, y: 18, note: 'Freedom' },
  ];

  const active = milestones[activeStep];

  return (
    <div className="bg-[#FAFAFB] border border-gray-200/80 rounded-xl p-4 space-y-2.5">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold uppercase tracking-wider text-[#606062]">
          Disciplined Compounding Curve
        </span>
        <span className="font-semibold text-[#EC268F] tabular-nums">
          {active.label} · {active.note}
        </span>
      </div>

      <svg viewBox="0 0 320 124" className="w-full h-28 overflow-visible">
        <defs>
          <linearGradient id="tmm-curve-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EC268F" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#EC268F" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Subtle reference lines */}
        <line x1="12" y1="112" x2="310" y2="112" stroke="#E4E4E7" strokeWidth="1" />
        <line
          x1="12"
          y1="72"
          x2="310"
          y2="72"
          stroke="#E4E4E7"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="12"
          y1="32"
          x2="310"
          y2="32"
          stroke="#E4E4E7"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Linear / inflation baseline */}
        <path
          d="M 14 108 L 304 82"
          fill="none"
          stroke="#606062"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.65"
        />

        {/* Area under compounding curve */}
        <path
          d="M 14 108 C 90 105, 175 82, 304 18 L 304 112 L 14 112 Z"
          fill="url(#tmm-curve-fill)"
        />

        {/* Animated compounding curve */}
        <path
          d="M 14 108 C 90 105, 175 82, 304 18"
          fill="none"
          stroke="#EC268F"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-draw-line"
        />

        {/* Milestone points */}
        {milestones.map((m, idx) => (
          <g key={m.label}>
            {idx === activeStep && (
              <circle
                cx={m.x}
                cy={m.y}
                r="9"
                fill="#EC268F"
                className="animate-pulse-ring origin-center"
                style={{ transformOrigin: `${m.x}px ${m.y}px` }}
              />
            )}
            <circle
              cx={m.x}
              cy={m.y}
              r={idx === activeStep ? '4.5' : '3'}
              fill={idx === activeStep ? '#EC268F' : '#FFFFFF'}
              stroke="#EC268F"
              strokeWidth="2"
              className="transition-all duration-300"
            />
          </g>
        ))}
      </svg>

      <div className="flex items-center justify-between text-[11px] text-[#606062]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-0.5 bg-[#EC268F] inline-block" /> Equity / SIP Growth
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-0.5 border-t border-dashed border-[#606062] inline-block" />{' '}
          Inflation Baseline
        </span>
      </div>
    </div>
  );
}

export function ThreeBucketFlowGraphic() {
  const [activeBucket, setActiveBucket] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveBucket((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const buckets = [
    { name: 'Bucket 1', role: 'Conservative', horizon: 'Immediate Cashflow' },
    { name: 'Bucket 2', role: 'Aggressive', horizon: 'Medium Horizon' },
    { name: 'Bucket 3', role: 'Equity', horizon: 'Long-Term Growth' },
  ];

  return (
    <div className="rounded-xl bg-white/8 border border-white/15 p-4 space-y-3">
      <div className="flex items-center justify-between text-[11px] text-white/75">
        <span className="uppercase tracking-wider font-semibold">Live Bucket Cascade</span>
        <span className="text-[#EC268F] font-semibold">Month-by-Month Sequencing</span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {buckets.map((b, i) => {
          const isCurrent = activeBucket === i;
          return (
            <div
              key={b.name}
              className={`rounded-lg p-3 border transition-all duration-300 ${
                isCurrent
                  ? 'bg-[#EC268F] border-[#EC268F] text-white shadow-sm'
                  : 'bg-white/5 border-white/15 text-white/85'
              }`}
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80 block">
                {b.name}
              </span>
              <span className="text-xs font-bold block mt-0.5">{b.role}</span>
              <span className="text-[10px] opacity-80 block mt-1">{b.horizon}</span>
            </div>
          );
        })}
      </div>

      <svg viewBox="0 0 320 22" className="w-full h-5">
        <line
          x1="54"
          y1="11"
          x2="156"
          y2="11"
          stroke="#EC268F"
          strokeWidth="2"
          className="animate-flow-dash"
        />
        <line
          x1="164"
          y1="11"
          x2="266"
          y2="11"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="2"
          className="animate-flow-dash"
        />
        <circle cx="54" cy="11" r="3" fill="#EC268F" />
        <circle cx="160" cy="11" r="3" fill="#FFFFFF" />
        <circle cx="266" cy="11" r="3" fill="#EC268F" />
      </svg>
    </div>
  );
}

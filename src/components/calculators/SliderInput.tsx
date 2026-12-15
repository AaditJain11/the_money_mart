import { useEffect, useState } from 'react';

interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  prefix?: string;
  suffix?: string;
  minLabel?: string;
  maxLabel?: string;
  hint?: string;
}

export function SliderInput({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  prefix,
  suffix,
  minLabel,
  maxLabel,
  hint,
}: SliderInputProps) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setDraft(String(value));
    }
  }, [value, focused]);

  const clamped = Math.min(Math.max(value, min), max);
  const percent = max > min ? ((clamped - min) / (max - min)) * 100 : 0;

  const commitDraft = (raw: string) => {
    const parsed = Number(raw.replace(/,/g, ''));
    if (Number.isFinite(parsed)) {
      const next = Math.min(Math.max(parsed, min), max);
      onChange(next);
      setDraft(String(next));
    } else {
      setDraft(String(value));
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <label className="text-sm font-semibold text-[#1E1E24]">{label}</label>
          {hint && <p className="text-xs text-[#606062] mt-0.5">{hint}</p>}
        </div>
        <div className="inline-flex items-center rounded-xl border border-gray-200 bg-[#FAFAFB] focus-within:border-[#EC268F] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#EC268F]/15 px-3 py-1.5 transition-all">
          {prefix && (
            <span className="text-sm font-semibold text-[#606062] mr-1 select-none">{prefix}</span>
          )}
          <input
            type="number"
            value={focused ? draft : value}
            min={min}
            max={max}
            step={step}
            onFocus={() => {
              setFocused(true);
              setDraft(String(value));
            }}
            onChange={(e) => {
              const raw = e.target.value;
              setDraft(raw);
              const parsed = Number(raw);
              if (raw !== '' && Number.isFinite(parsed) && parsed >= min && parsed <= max) {
                onChange(parsed);
              }
            }}
            onBlur={() => {
              setFocused(false);
              commitDraft(draft);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                commitDraft(draft);
                (e.target as HTMLInputElement).blur();
              }
            }}
            aria-label={label}
            className="w-28 sm:w-32 bg-transparent text-right text-sm font-bold text-[#1E1E24] tabular-nums focus:outline-none"
          />
          {suffix && (
            <span className="text-xs font-semibold text-[#606062] ml-1.5 select-none">{suffix}</span>
          )}
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={clamped}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} slider`}
        className="tmm-slider"
        style={{
          background: `linear-gradient(to right, #EC268F 0%, #EC268F ${percent}%, #E5E7EB ${percent}%, #E5E7EB 100%)`,
        }}
      />

      <div className="flex items-center justify-between text-[11px] font-medium text-[#606062] tabular-nums">
        <span>{minLabel ?? `${prefix ?? ''}${min.toLocaleString('en-IN')}${suffix ? ` ${suffix}` : ''}`}</span>
        <span>{maxLabel ?? `${prefix ?? ''}${max.toLocaleString('en-IN')}${suffix ? ` ${suffix}` : ''}`}</span>
      </div>
    </div>
  );
}

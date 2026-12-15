import { useState } from 'react';
import { formatINR, formatINRCompact } from '../../utils/financialMath';

export interface ChartSeries {
  key: string;
  label: string;
  color: string;
  dashed?: boolean;
}

export interface ChartPoint {
  label: string;
  values: Record<string, number>;
}

interface GrowthChartProps {
  data: ChartPoint[];
  series: ChartSeries[];
  height?: number;
}

export function GrowthChart({ data, series, height = 240 }: GrowthChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (data.length === 0) return null;

  const width = 640;
  const padLeft = 64;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allValues = data.flatMap((d) => series.map((s) => d.values[s.key] ?? 0));
  const rawMax = Math.max(...allValues, 1);
  const maxVal = rawMax * 1.08;

  const xAt = (idx: number) =>
    data.length === 1 ? padLeft + plotW / 2 : padLeft + (idx / (data.length - 1)) * plotW;
  const yAt = (val: number) => padTop + plotH - (Math.max(0, val) / maxVal) * plotH;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    value: maxVal * t,
    y: yAt(maxVal * t),
  }));

  const buildPath = (key: string) =>
    data
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(pt.values[key] ?? 0).toFixed(1)}`)
      .join(' ');

  const buildArea = (key: string) => {
    const line = buildPath(key);
    const lastX = xAt(data.length - 1).toFixed(1);
    const firstX = xAt(0).toFixed(1);
    const baseY = (padTop + plotH).toFixed(1);
    return `${line} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const labelStep = Math.max(1, Math.ceil(data.length / 6));
  const activeIdx = hoverIdx !== null ? hoverIdx : data.length - 1;
  const activePoint = data[activeIdx];

  return (
    <div className="space-y-3">
      {/* Legend & Active Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          {series.map((s) => (
            <div key={s.key} className="flex items-center gap-1.5">
              <span
                className="w-3 h-1.5 rounded-full inline-block"
                style={{ backgroundColor: s.color }}
              />
              <span className="font-medium text-[#606062]">{s.label}</span>
            </div>
          ))}
        </div>
        {activePoint && (
          <div className="flex flex-wrap items-center gap-3 bg-[#FAFAFB] border border-gray-200/80 rounded-lg px-2.5 py-1 tabular-nums">
            <span className="font-bold text-[#1E1E24]">{activePoint.label}:</span>
            {series.map((s) => (
              <span key={s.key} className="font-semibold" style={{ color: s.color }}>
                {formatINR(activePoint.values[s.key] ?? 0)}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* SVG Plot */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            {series.map((s) => (
              <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.20" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.01" />
              </linearGradient>
            ))}
          </defs>

          {/* Horizontal grid lines */}
          {yTicks.map((t, i) => (
            <g key={i}>
              <line
                x1={padLeft}
                y1={t.y}
                x2={width - padRight}
                y2={t.y}
                stroke="#E5E7EB"
                strokeDasharray={i === 0 ? undefined : '4 4'}
              />
              <text
                x={padLeft - 8}
                y={t.y + 4}
                textAnchor="end"
                className="fill-[#606062] text-[10px] font-medium"
              >
                {formatINRCompact(t.value)}
              </text>
            </g>
          ))}

          {/* Areas (for non-dashed series) */}
          {series
            .filter((s) => !s.dashed)
            .map((s) => (
              <path key={`area-${s.key}`} d={buildArea(s.key)} fill={`url(#grad-${s.key})`} />
            ))}

          {/* Lines */}
          {series.map((s) => (
            <path
              key={`line-${s.key}`}
              d={buildPath(s.key)}
              fill="none"
              stroke={s.color}
              strokeWidth={s.dashed ? 2 : 2.75}
              strokeDasharray={s.dashed ? '6 4' : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* X Axis Labels */}
          {data.map((pt, i) => {
            if (i !== 0 && i !== data.length - 1 && i % labelStep !== 0) return null;
            return (
              <text
                key={pt.label}
                x={xAt(i)}
                y={height - 8}
                textAnchor="middle"
                className="fill-[#606062] text-[10px] font-medium"
              >
                {pt.label}
              </text>
            );
          })}

          {/* Hover Vertical Crosshair & Dots */}
          {hoverIdx !== null && (
            <g>
              <line
                x1={xAt(hoverIdx)}
                y1={padTop}
                x2={xAt(hoverIdx)}
                y2={padTop + plotH}
                stroke="#EC268F"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {series.map((s) => (
                <circle
                  key={`dot-${s.key}`}
                  cx={xAt(hoverIdx)}
                  cy={yAt(data[hoverIdx].values[s.key] ?? 0)}
                  r="4.5"
                  fill="#ffffff"
                  stroke={s.color}
                  strokeWidth="2.5"
                />
              ))}
            </g>
          )}

          {/* Invisible hover columns */}
          {data.map((_, i) => {
            const colW = plotW / data.length;
            return (
              <rect
                key={`hit-${i}`}
                x={xAt(i) - colW / 2}
                y={padTop}
                width={colW}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}

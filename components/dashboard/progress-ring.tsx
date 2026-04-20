"use client";

import { Plus } from "lucide-react";

interface Segment {
  filled: boolean;
  color?: string; // Plutchik color if filled
}

interface ProgressRingProps {
  segments: Segment[];
  childName: string;
  onScan: () => void;
  size?: number;
}

export function ProgressRing({
  segments,
  childName,
  onScan,
  size = 260,
}: ProgressRingProps) {
  const stroke = 14;
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - stroke - 4) / 2;
  const gap = 0.08; // fraction of turn reserved for gaps between segments
  const totalGap = gap;
  const segAngle = (2 * Math.PI - totalGap) / segments.length;
  const startOffset = -Math.PI / 2 + totalGap / 2;

  const arc = (startAngle: number, endAngle: number) => {
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const large = endAngle - startAngle > Math.PI ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="overflow-visible">
        {segments.map((seg, i) => {
          const a1 = startOffset + i * segAngle + segAngle * 0.04;
          const a2 = startOffset + (i + 1) * segAngle - segAngle * 0.04;
          const d = arc(a1, a2);
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={seg.filled ? seg.color : "var(--border)"}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={seg.filled ? undefined : "2 6"}
              opacity={seg.filled ? 1 : 0.7}
              style={{
                transition: "stroke 0.5s ease",
              }}
            />
          );
        })}
      </svg>

      {/* Center avatar + CTA */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <button
          onClick={onScan}
          className="flex h-[110px] w-[110px] flex-col items-center justify-center rounded-full bg-white ring-1 ring-border shadow-[0_6px_24px_oklch(0.7_0.18_35/0.25)] active:scale-[0.97] transition-transform"
          aria-label="Start new scan"
        >
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full"
            style={{
              background:
                "linear-gradient(135deg, var(--primary), color-mix(in oklch, var(--primary) 80%, var(--magic)))",
            }}
          >
            <Plus className="h-6 w-6 text-white" strokeWidth={2.5} />
          </div>
          <p className="mt-1 font-[family-name:var(--font-fraunces)] text-[13px] font-semibold">
            {childName}
          </p>
        </button>
      </div>
    </div>
  );
}

"use client";

import { ChevronRight } from "lucide-react";

export interface TimelineEntry {
  id: string;
  childName: string;
  feeling: string;
  time: string;
  bodyPreview?: string;
  color: string;
}

export function TimelineCard({ entry }: { entry: TimelineEntry }) {
  return (
    <div
      className="flex items-center gap-3 rounded-[20px] p-3 ring-1 ring-border transition-transform active:scale-[0.99]"
      style={{
        background: `linear-gradient(135deg, color-mix(in oklch, ${entry.color} 8%, white), color-mix(in oklch, ${entry.color} 3%, white))`,
      }}
    >
      {/* Morphed-shape thumbnail */}
      <div
        className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-2xl"
        style={{
          background: `radial-gradient(circle at 35% 30%, color-mix(in oklch, ${entry.color} 90%, white) 0%, color-mix(in oklch, ${entry.color} 55%, black) 100%)`,
          boxShadow: `0 4px 16px color-mix(in oklch, ${entry.color} 30%, transparent)`,
        }}
      >
        <svg viewBox="0 0 40 40" className="h-9 w-9 text-white/85">
          <path
            d="M8 20 Q 8 8 20 8 Q 32 8 32 20 L 32 26 Q 28 28 24 24 Q 20 28 16 24 Q 12 28 8 26 Z"
            fill="currentColor"
            opacity="0.85"
          />
          <circle cx="16" cy="18" r="1.5" fill="#1a0a1a" />
          <circle cx="24" cy="18" r="1.5" fill="#1a0a1a" />
        </svg>
      </div>
      <div className="flex flex-1 flex-col">
        <p className="font-[family-name:var(--font-fraunces)] text-[15px] font-semibold leading-tight">
          {entry.childName} felt{" "}
          <span style={{ color: entry.color }}>{entry.feeling}</span>
        </p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{entry.time}</p>
        {entry.bodyPreview && (
          <p className="mt-1 text-[12px] leading-snug text-foreground/75 line-clamp-2">
            {entry.bodyPreview}
          </p>
        )}
      </div>
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </div>
  );
}

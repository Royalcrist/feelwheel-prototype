"use client";

import { motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { tagsForMatrix, colorForMatrix } from "@/lib/body/regions";

interface Props {
  onChange: (valence: number, intensity: number, color: string) => void;
  onTagsChange: (tags: string[]) => void;
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
}

/**
 * 2D valence×intensity grid.
 * Coordinate system:
 *   x (0..W): -1 (left, unpleasant) → +1 (right, pleasant)
 *   y (0..H): top = high intensity, bottom = low intensity
 */
export function SensationMatrix({
  onChange,
  selectedTags,
  onToggleTag,
}: Props) {
  const W = 280;
  const H = 180;
  const containerRef = useRef<HTMLDivElement>(null!);
  const x = useMotionValue(W / 2);
  const y = useMotionValue(H / 2);
  const [tags, setTags] = useState<string[]>(tagsForMatrix(0, 0.5));

  const update = (px: number, py: number) => {
    const valence = (px / W) * 2 - 1;
    const intensity = 1 - py / H;
    const col = colorForMatrix(valence, intensity);
    const t = tagsForMatrix(valence, intensity);
    setTags(t);
    onChange(valence, intensity, col);
  };

  useMotionValueEvent(x, "change", (v) => {
    update(v as number, y.get() as number);
  });
  useMotionValueEvent(y, "change", (v) => {
    update(x.get() as number, v as number);
  });

  const gridDots = Array.from({ length: 4 * 4 }, (_, i) => ({
    row: Math.floor(i / 4),
    col: i % 4,
  }));

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="relative mx-auto overflow-hidden rounded-[20px] bg-white/5 ring-1 ring-white/10"
        style={{ width: W, height: H }}
      >
        {/* Gradient quadrant background */}
        <div
          className="absolute inset-0 rounded-[20px]"
          style={{
            background: `linear-gradient(135deg,
              color-mix(in oklch, #e06055 18%, transparent) 0%,
              color-mix(in oklch, #f5c85c 15%, transparent) 50%,
              color-mix(in oklch, #62c9a6 18%, transparent) 100%)`,
          }}
        />
        <div
          className="absolute inset-0 rounded-[20px]"
          style={{
            background: `radial-gradient(ellipse at bottom left, color-mix(in oklch, #5a70c4 28%, transparent) 0%, transparent 60%)`,
          }}
        />

        {/* Grid dots */}
        {gridDots.map(({ row, col }, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/30"
            style={{
              left: `${(col / 3) * 90 + 5}%`,
              top: `${(row / 3) * 90 + 5}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}

        {/* Axis labels */}
        <span className="pointer-events-none absolute left-3 top-3 font-[family-name:var(--font-geist-mono)] text-[9px] uppercase tracking-wider text-white/55">
          High
        </span>
        <span className="pointer-events-none absolute bottom-3 left-3 font-[family-name:var(--font-geist-mono)] text-[9px] uppercase tracking-wider text-white/55">
          Low
        </span>
        <span className="pointer-events-none absolute right-3 top-3 font-[family-name:var(--font-geist-mono)] text-[9px] uppercase tracking-wider text-white/55">
          Pleasant
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 font-[family-name:var(--font-geist-mono)] text-[9px] uppercase tracking-wider text-white/55">
          Low
        </span>

        {/* Puck */}
        <motion.div
          drag
          dragConstraints={containerRef}
          dragElastic={0}
          dragMomentum={false}
          style={{ x, y }}
          className="absolute h-8 w-8 cursor-grab rounded-full bg-white ring-2 ring-white/60 shadow-[0_4px_16px_oklch(0_0_0/0.4)] active:cursor-grabbing"
        >
          <div className="absolute inset-1.5 rounded-full bg-[oklch(0.15_0.02_270)]" />
        </motion.div>
      </div>

      {/* Dynamic tags */}
      <div className="mt-4 flex flex-wrap gap-2 px-1">
        {tags.map((tag) => {
          const selected = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => onToggleTag(tag)}
              className="rounded-full px-3 py-1.5 text-[12px] font-medium transition active:scale-[0.97]"
              style={{
                background: selected ? "white" : "oklch(1 0 0 / 0.08)",
                color: selected ? "oklch(0.15 0.02 270)" : "white",
                boxShadow: selected
                  ? "0 4px 12px oklch(0 0 0 / 0.3)"
                  : undefined,
              }}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";

interface EmotionAxis {
  name: string;
  value: number;
  cssVar: string;
}

const SIZE = 300;
const CENTER = SIZE / 2;
const RADIUS = 110;

function polarToCartesian(angleDeg: number, radius: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CENTER + Math.cos(angleRad) * radius,
    y: CENTER + Math.sin(angleRad) * radius,
  };
}

export function EmotionRadar({ emotions }: { emotions: EmotionAxis[] }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const angleStep = 360 / emotions.length;
  const gridRadii = [RADIUS * 0.35, RADIUS];

  // Axis lines
  const axisLines = emotions.map((_, i) => {
    const end = polarToCartesian(i * angleStep, RADIUS);
    return { x2: end.x, y2: end.y };
  });

  // Data points
  const dataPoints = emotions.map((emotion, i) => {
    const r = (emotion.value / 100) * RADIUS;
    return polarToCartesian(i * angleStep, r);
  });

  // Polygon + segments
  const polygonPath =
    dataPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") +
    " Z";
  const segments = dataPoints.map((point, i) => {
    const next = dataPoints[(i + 1) % dataPoints.length];
    return {
      x1: point.x,
      y1: point.y,
      x2: next.x,
      y2: next.y,
      cssVar: emotions[i].cssVar,
    };
  });

  // Rank ALL emotions by value
  const rankMap = new Map(
    emotions
      .map((e, i) => ({ value: e.value, index: i }))
      .sort((a, b) => b.value - a.value)
      .map((s, rank) => [s.index, rank] as const),
  );
  const dominantIndex = [...rankMap.entries()].find(
    ([, rank]) => rank === 0,
  )![0];

  // Labels with tier-based offsets — ALL 8 visible
  const labels = emotions.map((emotion, i) => {
    const angle = i * angleStep;
    const rank = rankMap.get(i)!;
    const offset =
      rank === 0 ? RADIUS + 26 : rank < 4 ? RADIUS + 22 : RADIUS + 18;
    const pos = polarToCartesian(angle, offset);
    return { ...emotion, ...pos, angle, index: i, rank };
  });

  return (
    <div
      className="relative mx-auto"
      style={{ width: SIZE, height: SIZE, overflow: "visible" }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="overflow-visible"
      >
        {/* 2 grid circles */}
        {gridRadii.map((r, i) => (
          <circle
            key={i}
            cx={CENTER}
            cy={CENTER}
            r={r}
            fill="none"
            stroke="oklch(0.88 0.005 80)"
            strokeWidth="1"
            opacity={i === 0 ? 0.3 : 0.5}
          />
        ))}

        {/* Axis lines */}
        {axisLines.map((line, i) => (
          <line
            key={i}
            x1={CENTER}
            y1={CENTER}
            x2={line.x2}
            y2={line.y2}
            stroke="oklch(0.88 0.005 80)"
            strokeWidth="1"
            opacity={0.3}
          />
        ))}

        {/* Filled polygon */}
        <path
          d={polygonPath}
          fill="oklch(0.65 0.2 35 / 0.18)"
          className="transition-all duration-1000 ease-out"
          style={{ opacity: visible ? 1 : 0 }}
        />

        {/* Color-coded segments */}
        {segments.map((seg, i) => (
          <line
            key={i}
            x1={seg.x1}
            y1={seg.y1}
            x2={seg.x2}
            y2={seg.y2}
            stroke={`var(${seg.cssVar})`}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-700 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transitionDelay: `${i * 60}ms`,
            }}
          />
        ))}

        {/* Data dots */}
        {dataPoints.map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r={i === dominantIndex ? 6 : 5}
            fill={`var(${emotions[i].cssVar})`}
            className="transition-all duration-700 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transitionDelay: `${i * 60 + 100}ms`,
            }}
          />
        ))}
      </svg>

      {/* ALL 8 labels — 3 tiers of sizing */}
      {labels.map((label) => {
        const isDominant = label.rank === 0;
        const isTop4 = label.rank < 4;
        const isRight = label.x > CENTER;
        const isCenter = Math.abs(label.x - CENTER) < 20;
        const isBottom = label.y > CENTER;

        return (
          <div
            key={label.index}
            className="absolute flex items-center gap-1 transition-all duration-500"
            style={{
              left: label.x,
              top: label.y,
              transform: `translate(${isCenter ? "-50%" : isRight ? "0%" : "-100%"}, ${isCenter && !isBottom ? "-100%" : isCenter && isBottom ? "0%" : "-50%"})`,
              opacity: visible ? 1 : 0,
              transitionDelay: `${label.index * 40 + 300}ms`,
            }}
          >
            <span
              className="rounded-full flex-shrink-0"
              style={{
                width: isDominant ? 10 : isTop4 ? 7 : 5,
                height: isDominant ? 10 : isTop4 ? 7 : 5,
                backgroundColor: `var(${label.cssVar})`,
              }}
            />
            {/* Name — shown for ALL 8 emotions */}
            <span
              className={`whitespace-nowrap ${
                isDominant
                  ? "text-[13px] font-semibold text-foreground"
                  : isTop4
                    ? "text-[11px] font-medium text-muted-foreground"
                    : "text-[9px] font-normal text-muted-foreground/70"
              }`}
            >
              {label.name}
            </span>
            {/* Value — shown only for top 4 */}
            {isTop4 && (
              <span
                className={`font-[family-name:var(--font-geist-mono)] whitespace-nowrap ${
                  isDominant
                    ? "text-[13px] font-bold text-foreground"
                    : "text-[11px] text-muted-foreground"
                }`}
              >
                {label.value}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

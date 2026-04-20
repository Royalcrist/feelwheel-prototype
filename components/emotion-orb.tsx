"use client";

import { useState, useEffect } from "react";

interface EmotionData {
  name: string;
  percentage: number;
  cssVar: string;
}

function getLabelPosition(
  angleDeg: number,
  orbRadius: number,
  labelDistance: number,
) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: Math.cos(angleRad) * (orbRadius + labelDistance),
    y: Math.sin(angleRad) * (orbRadius + labelDistance),
  };
}

export function EmotionOrb({
  emotions,
  dominantIndex = 0,
  confidence,
}: {
  emotions: EmotionData[];
  dominantIndex?: number;
  confidence: number;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const ORB_SIZE = 220;
  const ORB_RADIUS = ORB_SIZE / 2;
  const LABEL_DISTANCE = 44;
  const CONTAINER_SIZE = 340;

  // Build proportional conic-gradient with visible color regions
  const conicGradient = (() => {
    let a = 0;
    const s: string[] = [];
    emotions.forEach((emotion) => {
      const arcPct = emotion.percentage;
      s.push(`var(${emotion.cssVar}) ${a + arcPct * 0.08}%`);
      s.push(`var(${emotion.cssVar}) ${a + arcPct * 0.92}%`);
      a += arcPct;
    });
    s.push(`var(${emotions[0].cssVar}) 100%`);
    return `conic-gradient(from 0deg, ${s.join(", ")})`;
  })();

  // Calculate angular midpoints for label positioning
  const labelPositions = emotions.reduce<{
    pos: ReturnType<typeof getLabelPosition>[];
    cumDeg: number;
  }>(
    (state, emotion) => {
      const arcDeg = (emotion.percentage / 100) * 360;
      const midpoint = state.cumDeg + arcDeg / 2;
      state.pos.push(getLabelPosition(midpoint, ORB_RADIUS, LABEL_DISTANCE));
      return { pos: state.pos, cumDeg: state.cumDeg + arcDeg };
    },
    { pos: [], cumDeg: 0 },
  ).pos;

  // SVG confidence ring
  const ringRadius = ORB_RADIUS + 6;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const filledLength = (confidence / 100) * ringCircumference;

  return (
    <div
      className="relative mx-auto"
      style={{ width: CONTAINER_SIZE, height: CONTAINER_SIZE }}
    >
      {/* Centered orb group */}
      <div
        className="absolute"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {/* Glow */}
        <div
          className="absolute rounded-full"
          style={{
            inset: -16,
            background: `var(${emotions[dominantIndex].cssVar})`,
            opacity: 0.18,
            filter: "blur(28px)",
          }}
        />

        {/* Orb clipping container */}
        <div
          className="relative rounded-full overflow-hidden"
          style={{ width: ORB_SIZE, height: ORB_SIZE }}
        >
          {/* Blurred conic gradient with visible regions */}
          <div
            className="absolute rounded-full"
            style={{
              inset: -24,
              background: conicGradient,
              filter: "blur(12px)",
            }}
          />
        </div>

        {/* 3D highlight */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(
              ellipse at 30% 25%,
              rgba(255,255,255,0.55) 0%,
              rgba(255,255,255,0.08) 30%,
              transparent 60%
            )`,
          }}
        />

        {/* Confidence ring */}
        <svg
          className="absolute"
          style={{
            top: -6,
            left: -6,
            width: ORB_SIZE + 12,
            height: ORB_SIZE + 12,
          }}
          viewBox={`0 0 ${ORB_SIZE + 12} ${ORB_SIZE + 12}`}
        >
          {/* Background ring */}
          <circle
            cx={(ORB_SIZE + 12) / 2}
            cy={(ORB_SIZE + 12) / 2}
            r={ringRadius}
            fill="none"
            stroke={`var(${emotions[dominantIndex].cssVar})`}
            strokeWidth="2"
            opacity="0.15"
          />
          {/* Filled ring */}
          <circle
            cx={(ORB_SIZE + 12) / 2}
            cy={(ORB_SIZE + 12) / 2}
            r={ringRadius}
            fill="none"
            stroke={`var(${emotions[dominantIndex].cssVar})`}
            strokeWidth="2.5"
            opacity="0.5"
            strokeDasharray={`${filledLength} ${ringCircumference}`}
            strokeLinecap="round"
            transform={`rotate(-90, ${(ORB_SIZE + 12) / 2}, ${(ORB_SIZE + 12) / 2})`}
          />
        </svg>
      </div>

      {/* Floating labels */}
      {emotions.map((emotion, i) => {
        const pos = labelPositions[i];
        const isDominant = i === dominantIndex;
        const isRight = pos.x > 0;

        return (
          <div
            key={emotion.name}
            className="absolute flex items-center gap-1.5 transition-all duration-700 ease-out"
            style={{
              left: `calc(50% + ${pos.x}px)`,
              top: `calc(50% + ${pos.y}px)`,
              transform: `translate(${isRight ? "0%" : "-100%"}, -50%)`,
              opacity: visible ? 1 : 0,
              transitionDelay: `${i * 100 + 200}ms`,
            }}
          >
            {/* Colored dot */}
            <span
              className="flex-shrink-0 rounded-full"
              style={{
                width: isDominant ? 10 : 8,
                height: isDominant ? 10 : 8,
                backgroundColor: `var(${emotion.cssVar})`,
              }}
            />
            {/* Name */}
            <span
              className={`whitespace-nowrap ${
                isDominant
                  ? "text-sm font-semibold text-foreground"
                  : "text-xs font-medium text-muted-foreground"
              }`}
            >
              {emotion.name}
            </span>
            {/* Percentage */}
            <span
              className={`font-[family-name:var(--font-geist-mono)] whitespace-nowrap ${
                isDominant
                  ? "text-sm font-bold text-foreground"
                  : "text-xs text-muted-foreground"
              }`}
            >
              {emotion.percentage}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

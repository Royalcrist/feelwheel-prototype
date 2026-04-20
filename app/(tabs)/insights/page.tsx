"use client";

import { Card } from "@/components/ui/card";
import { Shield, TrendingUp, Moon } from "lucide-react";

export default function InsightsPage() {
  // Monthly emotion mix (for donut)
  const monthlyMix = [
    { name: "Joy", percentage: 42, cssVar: "--plutchik-joy" },
    { name: "Trust", percentage: 28, cssVar: "--plutchik-trust" },
    { name: "Anger", percentage: 12, cssVar: "--plutchik-anger" },
    { name: "Sadness", percentage: 10, cssVar: "--plutchik-sadness" },
    { name: "Other", percentage: 8, cssVar: "--plutchik-surprise" },
  ];

  // Weekly aggregates (for stacked area)
  const weeklyData = [
    { week: "W1", joy: 25, trust: 20, anger: 30, sadness: 25 },
    { week: "W2", joy: 35, trust: 25, anger: 20, sadness: 20 },
    { week: "W3", joy: 50, trust: 30, anger: 10, sadness: 10 },
    { week: "W4", joy: 55, trust: 30, anger: 8, sadness: 7 },
  ];

  // Daily emotions (for strip) — 28 days, each with proportional emotion breakdown
  const dailyData = [
    {
      day: "M",
      date: 1,
      emotions: [
        { css: "--plutchik-sadness", pct: 50 },
        { css: "--plutchik-anger", pct: 30 },
        { css: "--plutchik-trust", pct: 20 },
      ],
    },
    {
      day: "T",
      date: 2,
      emotions: [
        { css: "--plutchik-anger", pct: 60 },
        { css: "--plutchik-sadness", pct: 25 },
        { css: "--plutchik-joy", pct: 15 },
      ],
    },
    {
      day: "W",
      date: 3,
      emotions: [
        { css: "--plutchik-sadness", pct: 40 },
        { css: "--plutchik-trust", pct: 35 },
        { css: "--plutchik-joy", pct: 25 },
      ],
    },
    {
      day: "T",
      date: 4,
      emotions: [
        { css: "--plutchik-trust", pct: 40 },
        { css: "--plutchik-joy", pct: 35 },
        { css: "--plutchik-anger", pct: 25 },
      ],
    },
    {
      day: "F",
      date: 5,
      emotions: [
        { css: "--plutchik-anger", pct: 55 },
        { css: "--plutchik-sadness", pct: 30 },
        { css: "--plutchik-fear", pct: 15 },
      ],
    },
    {
      day: "S",
      date: 6,
      emotions: [
        { css: "--plutchik-joy", pct: 50 },
        { css: "--plutchik-trust", pct: 30 },
        { css: "--plutchik-anticipation", pct: 20 },
      ],
    },
    {
      day: "S",
      date: 7,
      emotions: [
        { css: "--plutchik-trust", pct: 45 },
        { css: "--plutchik-joy", pct: 40 },
        { css: "--plutchik-sadness", pct: 15 },
      ],
    },
    // Week 2
    {
      day: "M",
      date: 8,
      emotions: [
        { css: "--plutchik-joy", pct: 45 },
        { css: "--plutchik-trust", pct: 35 },
        { css: "--plutchik-anger", pct: 20 },
      ],
    },
    {
      day: "T",
      date: 9,
      emotions: [
        { css: "--plutchik-trust", pct: 50 },
        { css: "--plutchik-joy", pct: 35 },
        { css: "--plutchik-sadness", pct: 15 },
      ],
    },
    {
      day: "W",
      date: 10,
      emotions: [
        { css: "--plutchik-anger", pct: 40 },
        { css: "--plutchik-joy", pct: 35 },
        { css: "--plutchik-trust", pct: 25 },
      ],
    },
    {
      day: "T",
      date: 11,
      emotions: [
        { css: "--plutchik-joy", pct: 55 },
        { css: "--plutchik-trust", pct: 30 },
        { css: "--plutchik-sadness", pct: 15 },
      ],
    },
    {
      day: "F",
      date: 12,
      emotions: [
        { css: "--plutchik-trust", pct: 45 },
        { css: "--plutchik-joy", pct: 40 },
        { css: "--plutchik-anger", pct: 15 },
      ],
    },
    {
      day: "S",
      date: 13,
      emotions: [
        { css: "--plutchik-joy", pct: 50 },
        { css: "--plutchik-trust", pct: 35 },
        { css: "--plutchik-anticipation", pct: 15 },
      ],
    },
    {
      day: "S",
      date: 14,
      emotions: [
        { css: "--plutchik-trust", pct: 55 },
        { css: "--plutchik-joy", pct: 35 },
        { css: "--plutchik-sadness", pct: 10 },
      ],
    },
    // Week 3
    {
      day: "M",
      date: 15,
      emotions: [
        { css: "--plutchik-joy", pct: 50 },
        { css: "--plutchik-trust", pct: 35 },
        { css: "--plutchik-anger", pct: 15 },
      ],
    },
    {
      day: "T",
      date: 16,
      emotions: [
        { css: "--plutchik-trust", pct: 50 },
        { css: "--plutchik-joy", pct: 40 },
        { css: "--plutchik-sadness", pct: 10 },
      ],
    },
    {
      day: "W",
      date: 17,
      emotions: [
        { css: "--plutchik-joy", pct: 60 },
        { css: "--plutchik-trust", pct: 30 },
        { css: "--plutchik-anticipation", pct: 10 },
      ],
    },
    {
      day: "T",
      date: 18,
      emotions: [
        { css: "--plutchik-sadness", pct: 35 },
        { css: "--plutchik-joy", pct: 35 },
        { css: "--plutchik-trust", pct: 30 },
      ],
    },
    {
      day: "F",
      date: 19,
      emotions: [
        { css: "--plutchik-trust", pct: 50 },
        { css: "--plutchik-joy", pct: 40 },
        { css: "--plutchik-anger", pct: 10 },
      ],
    },
    {
      day: "S",
      date: 20,
      emotions: [
        { css: "--plutchik-joy", pct: 55 },
        { css: "--plutchik-trust", pct: 30 },
        { css: "--plutchik-anticipation", pct: 15 },
      ],
    },
    {
      day: "S",
      date: 21,
      emotions: [
        { css: "--plutchik-trust", pct: 55 },
        { css: "--plutchik-joy", pct: 35 },
        { css: "--plutchik-sadness", pct: 10 },
      ],
    },
    // Week 4
    {
      day: "M",
      date: 22,
      emotions: [
        { css: "--plutchik-joy", pct: 55 },
        { css: "--plutchik-trust", pct: 35 },
        { css: "--plutchik-anger", pct: 10 },
      ],
    },
    {
      day: "T",
      date: 23,
      emotions: [
        { css: "--plutchik-trust", pct: 55 },
        { css: "--plutchik-joy", pct: 35 },
        { css: "--plutchik-sadness", pct: 10 },
      ],
    },
    {
      day: "W",
      date: 24,
      emotions: [
        { css: "--plutchik-joy", pct: 50 },
        { css: "--plutchik-trust", pct: 40 },
        { css: "--plutchik-anticipation", pct: 10 },
      ],
    },
    {
      day: "T",
      date: 25,
      emotions: [
        { css: "--plutchik-trust", pct: 50 },
        { css: "--plutchik-joy", pct: 40 },
        { css: "--plutchik-sadness", pct: 10 },
      ],
    },
    {
      day: "F",
      date: 26,
      emotions: [
        { css: "--plutchik-joy", pct: 60 },
        { css: "--plutchik-trust", pct: 30 },
        { css: "--plutchik-anticipation", pct: 10 },
      ],
    },
    {
      day: "S",
      date: 27,
      emotions: [
        { css: "--plutchik-trust", pct: 50 },
        { css: "--plutchik-joy", pct: 40 },
        { css: "--plutchik-sadness", pct: 10 },
      ],
    },
    {
      day: "S",
      date: 28,
      emotions: [
        { css: "--plutchik-anger", pct: 55 },
        { css: "--plutchik-sadness", pct: 30 },
        { css: "--plutchik-fear", pct: 15 },
      ],
    },
  ];

  const insights = [
    {
      icon: Shield,
      title: "Monday mornings",
      body: "Anger tends to spike after weekends. Extra patience helps.",
      cssVar: "--plutchik-anger",
    },
    {
      icon: TrendingUp,
      title: "Trust is growing",
      body: "Up significantly this month. Anna is building emotional security.",
      cssVar: "--plutchik-trust",
    },
    {
      icon: Moon,
      title: "Bedtime sadness",
      body: "Sadness peaks in the evening. A calm routine could help.",
      cssVar: "--plutchik-sadness",
    },
  ];

  // Donut chart math
  const donutRadius = 70;
  const donutCircumference = 2 * Math.PI * donutRadius;

  // Stacked area chart — calculate paths
  const areaW = 310;
  const areaH = 120;
  const weekX = weeklyData.map(
    (_, i) => 20 + i * ((areaW - 40) / (weeklyData.length - 1)),
  );

  function buildAreaPath(values: number[], baseline: number[]) {
    const topPoints = values.map((v, i) => `${weekX[i]},${areaH - v * 1.1}`);
    const bottomPoints = baseline
      .map((v, i) => `${weekX[i]},${areaH - v * 1.1}`)
      .reverse();
    return `M ${topPoints.join(" L ")} L ${bottomPoints.join(" L ")} Z`;
  }

  const sadBase = weeklyData.map(() => 0);
  const angerBase = weeklyData.map((w) => w.sadness);
  const trustBase = weeklyData.map((w) => w.sadness + w.anger);
  const joyBase = weeklyData.map((w) => w.sadness + w.anger + w.trust);
  const joyTop = weeklyData.map((w) => w.sadness + w.anger + w.trust + w.joy);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="p-5 pb-1">
        <h1 className="text-[28px] font-[family-name:var(--font-plus-jakarta)] font-bold text-foreground tracking-[-0.02em]">
          Anna&apos;s April
        </h1>
        <p className="text-[13px] font-[family-name:var(--font-plus-jakarta)] font-semibold text-muted-foreground uppercase tracking-[0.06em] mt-0.5">
          Emotional Profile
        </p>
      </header>

      <main className="px-5">
        {/* Hero Narrative Card */}
        <Card className="p-5 mb-4 mt-3">
          <div className="flex items-center gap-4">
            {/* Mini emotion orb */}
            <div className="relative flex-shrink-0">
              <div className="w-[100px] h-[100px] rounded-full overflow-hidden relative">
                <div
                  className="absolute inset-[-16px] rounded-full"
                  style={{
                    background: `conic-gradient(from 0deg,
                      var(--plutchik-joy) 0%,
                      var(--plutchik-joy) 38%,
                      var(--plutchik-trust) 42%,
                      var(--plutchik-trust) 65%,
                      var(--plutchik-anger) 70%,
                      var(--plutchik-anger) 80%,
                      var(--plutchik-sadness) 85%,
                      var(--plutchik-sadness) 93%,
                      var(--plutchik-joy) 100%
                    )`,
                    filter: "blur(10px)",
                  }}
                />
              </div>
              {/* 3D highlight */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 25%, rgba(255,255,255,0.5) 0%, transparent 55%)",
                }}
              />
            </div>
            {/* Narrative text */}
            <p className="text-[15px] font-medium leading-relaxed text-foreground">
              Anna&apos;s month has been{" "}
              <span style={{ color: "var(--plutchik-joy)" }}>
                mostly joyful
              </span>{" "}
              and{" "}
              <span style={{ color: "var(--plutchik-trust)" }}>trusting</span>,
              with a{" "}
              <span style={{ color: "var(--plutchik-anger)" }}>
                rocky start
              </span>
              .
            </p>
          </div>
        </Card>

        {/* Emotion Mix — SVG Donut */}
        <Card className="p-4 mb-4">
          <h3 className="text-[13px] font-[family-name:var(--font-plus-jakarta)] font-semibold text-foreground mb-3">
            How Anna Felt
          </h3>
          <div className="flex items-center gap-4">
            {/* Donut */}
            <div className="relative flex-shrink-0">
              <svg width="160" height="160" viewBox="0 0 160 160">
                {(() => {
                  let cumPct = 0;
                  return monthlyMix.map((emotion, i) => {
                    const dashLen =
                      (emotion.percentage / 100) * donutCircumference;
                    const offset = -(cumPct / 100) * donutCircumference;
                    cumPct += emotion.percentage;
                    return (
                      <circle
                        key={i}
                        cx="80"
                        cy="80"
                        r={donutRadius}
                        fill="none"
                        stroke={`var(${emotion.cssVar})`}
                        strokeWidth="22"
                        strokeDasharray={`${dashLen} ${donutCircumference}`}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        transform="rotate(-90, 80, 80)"
                        className="transition-all duration-1000"
                      />
                    );
                  });
                })()}
                {/* Center text */}
                <text
                  x="80"
                  y="74"
                  textAnchor="middle"
                  className="fill-foreground"
                  style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "28px",
                    fontWeight: 800,
                  }}
                >
                  42%
                </text>
                <text
                  x="80"
                  y="94"
                  textAnchor="middle"
                  style={{
                    fontFamily: "var(--font-plus-jakarta)",
                    fontSize: "11px",
                    fontWeight: 600,
                    fill: "var(--plutchik-joy)",
                  }}
                >
                  Joy
                </text>
              </svg>
            </div>
            {/* Legend */}
            <div className="space-y-2">
              {monthlyMix.map((e, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: `var(${e.cssVar})` }}
                  />
                  <span className="text-[12px] text-foreground">{e.name}</span>
                  <span className="text-[12px] font-[family-name:var(--font-geist-mono)] text-muted-foreground ml-auto">
                    {e.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Weekly Emotional Arc — Stacked Area Chart */}
        <Card className="p-4 mb-4">
          <h3 className="text-[13px] font-[family-name:var(--font-plus-jakarta)] font-semibold text-foreground mb-3">
            Emotional Arc
          </h3>
          <svg
            width="100%"
            viewBox={`0 0 ${areaW} ${areaH + 24}`}
            className="overflow-visible"
          >
            {/* Sadness layer (bottom) */}
            <path
              d={buildAreaPath(angerBase, sadBase)}
              fill="var(--plutchik-sadness)"
              opacity="0.5"
            />
            {/* Anger layer */}
            <path
              d={buildAreaPath(trustBase, angerBase)}
              fill="var(--plutchik-anger)"
              opacity="0.5"
            />
            {/* Trust layer */}
            <path
              d={buildAreaPath(joyBase, trustBase)}
              fill="var(--plutchik-trust)"
              opacity="0.5"
            />
            {/* Joy layer (top) */}
            <path
              d={buildAreaPath(joyTop, joyBase)}
              fill="var(--plutchik-joy)"
              opacity="0.5"
            />

            {/* Week labels */}
            {weeklyData.map((w, i) => (
              <text
                key={i}
                x={weekX[i]}
                y={areaH + 16}
                textAnchor="middle"
                style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "10px",
                  fill: "oklch(0.5 0.01 80)",
                }}
              >
                {w.week}
              </text>
            ))}
          </svg>
          {/* Narrative caption */}
          <div
            className="mt-3 px-3 py-2 rounded-xl"
            style={{ backgroundColor: "oklch(0.96 0.008 80)" }}
          >
            <p className="text-[12px] text-muted-foreground leading-relaxed">
              Weeks 1-2 had more{" "}
              <span
                className="font-semibold"
                style={{ color: "var(--plutchik-anger)" }}
              >
                anger
              </span>
              . By week 3,{" "}
              <span
                className="font-semibold"
                style={{ color: "var(--plutchik-joy)" }}
              >
                joy
              </span>{" "}
              became dominant.
            </p>
          </div>
        </Card>

        {/* Daily Emotion Strip — horizontal scroll */}
        <div className="mb-4">
          <h3 className="text-[13px] font-[family-name:var(--font-plus-jakarta)] font-semibold text-foreground mb-3">
            Daily Emotions
          </h3>
          <div className="flex gap-1.5 overflow-x-auto -mx-5 px-5 pb-2 snap-x">
            {dailyData.map((day, i) => {
              const isToday = i === 27;
              return (
                <div
                  key={i}
                  className={`flex-shrink-0 snap-start flex flex-col items-center ${isToday ? "w-[38px]" : "w-[34px]"}`}
                >
                  {/* Stacked bar */}
                  <div
                    className={`w-full rounded-lg overflow-hidden ${isToday ? "ring-2 ring-primary/40" : ""}`}
                    style={{ height: 56 }}
                  >
                    {day.emotions.map((em, ei) => (
                      <div
                        key={ei}
                        style={{
                          height: `${em.pct}%`,
                          backgroundColor: `var(${em.css})`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[8px] font-[family-name:var(--font-geist-mono)] text-muted-foreground mt-1">
                    {day.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Insight Cards — tinted backgrounds */}
        <div className="space-y-2 mb-4">
          {insights.map((insight, i) => {
            const Icon = insight.icon;
            return (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{
                  backgroundColor: `color-mix(in oklch, var(${insight.cssVar}) 8%, var(--background))`,
                }}
              >
                <div className="flex items-start gap-3">
                  <Icon
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    style={{ color: `var(${insight.cssVar})` }}
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-foreground">
                      {insight.title}
                    </p>
                    <p className="text-[12px] text-muted-foreground mt-0.5 leading-relaxed">
                      {insight.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

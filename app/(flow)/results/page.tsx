"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Share2,
  RotateCw,
  Flame,
  TrendingUp,
  Zap,
  Users,
  BookOpen,
  Moon,
} from "lucide-react";
import { EmotionRadar } from "@/components/emotion-radar";
import { useState, useEffect } from "react";

export default function ResultsPage() {
  const router = useRouter();
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const radarEmotions = [
    { name: "Joy", value: 12, cssVar: "--plutchik-joy" },
    { name: "Trust", value: 8, cssVar: "--plutchik-trust" },
    { name: "Fear", value: 45, cssVar: "--plutchik-fear" },
    { name: "Surprise", value: 5, cssVar: "--plutchik-surprise" },
    { name: "Sadness", value: 68, cssVar: "--plutchik-sadness" },
    { name: "Disgust", value: 55, cssVar: "--plutchik-disgust" },
    { name: "Anger", value: 85, cssVar: "--plutchik-anger" },
    { name: "Anticipation", value: 20, cssVar: "--plutchik-anticipation" },
  ];

  const recentScans = [
    {
      time: "Mon PM",
      emotion: "Sadness",
      cssVar: "--plutchik-sadness",
      intensity: 68,
    },
    { time: "Tue AM", emotion: "Joy", cssVar: "--plutchik-joy", intensity: 55 },
    {
      time: "Tue PM",
      emotion: "Trust",
      cssVar: "--plutchik-trust",
      intensity: 60,
    },
    { time: "Wed AM", emotion: "Joy", cssVar: "--plutchik-joy", intensity: 45 },
    {
      time: "Wed PM",
      emotion: "Anger",
      cssVar: "--plutchik-anger",
      intensity: 85,
    },
  ];

  const triggerIcons = [Users, BookOpen, Moon];
  const triggers = [
    { label: "Sibling conflict", count: 5, cssVar: "--plutchik-anger" },
    { label: "Homework time", count: 2, cssVar: "--plutchik-sadness" },
    { label: "Bedtime routine", count: 2, cssVar: "--plutchik-disgust" },
  ];

  const maxBarHeight = 72;

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="flex items-center justify-between p-5">
        <button
          onClick={() => router.push("/")}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <h1 className="text-[15px] font-[family-name:var(--font-plus-jakarta)] font-semibold">
            Anna&apos;s Emotions
          </h1>
          <p className="text-[11px] text-muted-foreground">Wed 3:45 PM</p>
        </div>
        <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted">
          <Share2 className="w-4 h-4" />
        </button>
      </header>

      {/* ANGRY badge — tight to radar */}
      <div className="flex justify-center mb-1">
        <div
          className="px-5 py-1.5 rounded-full text-white font-[family-name:var(--font-plus-jakarta)] font-bold text-[15px] tracking-wide flex items-center gap-1.5"
          style={{ backgroundColor: "var(--plutchik-anger)" }}
        >
          <Flame className="w-4 h-4" />
          ANGRY
        </div>
      </div>

      {/* Radar — NO card wrapper, breathes freely */}
      <EmotionRadar emotions={radarEmotions} />

      {/* Insight caption — tight to radar */}
      <p className="text-center text-[13px] text-muted-foreground italic px-5 mt-1 mb-4">
        Anger-sadness blend signals jealousy
      </p>

      {/* Over Time — emotional arc bar chart */}
      <div className="px-5 mb-3">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[13px] font-[family-name:var(--font-plus-jakarta)] font-semibold text-foreground flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              Over Time
            </h3>
            <span className="text-[10px] font-[family-name:var(--font-geist-mono)] text-muted-foreground tracking-wide uppercase">
              Last 5 scans
            </span>
          </div>

          {/* Bar chart */}
          <div className="relative">
            {/* SVG connecting dashed line */}
            <svg
              className="absolute inset-0 w-full pointer-events-none"
              style={{ height: maxBarHeight + 20 }}
              preserveAspectRatio="none"
            >
              <polyline
                points={recentScans
                  .map((scan, i) => {
                    const x = 30 + i * ((350 - 60) / (recentScans.length - 1));
                    const barH = (scan.intensity / 100) * maxBarHeight;
                    const y = maxBarHeight + 16 - barH;
                    return `${x},${y}`;
                  })
                  .join(" ")}
                stroke="oklch(0.75 0.01 80)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="4 3"
                fill="none"
                style={{ opacity: animated ? 0.6 : 0 }}
              />
            </svg>

            {/* Bars */}
            <div
              className="flex items-end justify-between"
              style={{ height: maxBarHeight + 20 }}
            >
              {recentScans.map((scan, i) => {
                const barH = Math.max((scan.intensity / 100) * maxBarHeight, 8);
                const isLatest = i === recentScans.length - 1;
                return (
                  <div
                    key={i}
                    className="flex flex-col items-center"
                    style={{ width: 44 }}
                  >
                    {isLatest && (
                      <span
                        className="text-[10px] font-[family-name:var(--font-geist-mono)] font-bold mb-1"
                        style={{ color: `var(${scan.cssVar})` }}
                      >
                        {scan.intensity}
                      </span>
                    )}
                    <div
                      className="w-[18px] rounded-t-[5px] rounded-b-[3px] transition-all duration-700 ease-out"
                      style={{
                        height: animated ? barH : 0,
                        backgroundColor: `var(${scan.cssVar})`,
                        opacity: isLatest ? 1 : 0.45 + i * 0.1,
                        transitionDelay: `${i * 100}ms`,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Time axis */}
            <div className="flex items-center justify-between mt-2 border-t border-border/30 pt-2">
              {recentScans.map((scan, i) => {
                const isLatest = i === recentScans.length - 1;
                return (
                  <div
                    key={i}
                    className="flex flex-col items-center"
                    style={{ width: 44 }}
                  >
                    <span
                      className={`text-[9px] font-[family-name:var(--font-geist-mono)] ${isLatest ? "text-foreground font-semibold" : "text-muted-foreground"}`}
                    >
                      {scan.time}
                    </span>
                    {isLatest && (
                      <span
                        className="text-[8px] font-[family-name:var(--font-plus-jakarta)] font-semibold mt-0.5 uppercase tracking-widest"
                        style={{ color: `var(${scan.cssVar})` }}
                      >
                        Now
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Narrative summary */}
          <div
            className="mt-3 px-3 py-2 rounded-xl"
            style={{ backgroundColor: "oklch(0.96 0.008 80)" }}
          >
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              <span
                className="font-semibold"
                style={{ color: "var(--plutchik-anger)" }}
              >
                Anger
              </span>{" "}
              spiked this afternoon. Earlier today was calmer.
            </p>
          </div>
        </Card>
      </div>

      {/* Triggers — ranked list with proportional bars */}
      <div className="px-5 mb-3">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[13px] font-[family-name:var(--font-plus-jakarta)] font-semibold text-foreground flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-muted-foreground" />
              Triggers
            </h3>
            <span className="text-[10px] font-[family-name:var(--font-geist-mono)] text-muted-foreground tracking-wide uppercase">
              This week
            </span>
          </div>

          <div className="space-y-2">
            {triggers.map((trigger, i) => {
              const maxCount = triggers[0].count;
              const barWidthPct = (trigger.count / maxCount) * 100;
              const isTop = i === 0;
              const IconComponent = triggerIcons[i];

              return (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-xl transition-all duration-500"
                  style={{
                    opacity: animated ? 1 : 0,
                    transform: animated ? "translateY(0)" : "translateY(8px)",
                    transitionDelay: `${i * 120 + 200}ms`,
                  }}
                >
                  {/* Proportional background bar */}
                  <div
                    className="absolute inset-y-0 left-0 rounded-xl transition-all duration-700 ease-out"
                    style={{
                      width: animated ? `${barWidthPct}%` : "0%",
                      backgroundColor: `var(${trigger.cssVar})`,
                      opacity: isTop ? 0.12 : 0.06,
                      transitionDelay: `${i * 120 + 300}ms`,
                    }}
                  />

                  {/* Content */}
                  <div
                    className={`relative flex items-center gap-3 ${isTop ? "py-3 px-3" : "py-2.5 px-3"}`}
                  >
                    {/* Icon */}
                    <div
                      className={`flex items-center justify-center rounded-lg flex-shrink-0 ${isTop ? "w-9 h-9" : "w-7 h-7"}`}
                      style={{
                        backgroundColor: `color-mix(in oklch, var(${trigger.cssVar}) 15%, transparent)`,
                      }}
                    >
                      <IconComponent
                        className={isTop ? "w-4 h-4" : "w-3.5 h-3.5"}
                        style={{ color: `var(${trigger.cssVar})` }}
                      />
                    </div>

                    {/* Label */}
                    <span
                      className={`flex-1 font-[family-name:var(--font-plus-jakarta)] ${isTop ? "text-[14px] font-semibold text-foreground" : "text-[12px] font-medium text-foreground/75"}`}
                    >
                      {trigger.label}
                    </span>

                    {/* Frequency badge */}
                    <div
                      className={`rounded-lg ${isTop ? "px-2.5 py-1" : "px-2 py-0.5"}`}
                      style={{
                        backgroundColor: isTop
                          ? `var(${trigger.cssVar})`
                          : "transparent",
                      }}
                    >
                      <span
                        className={`font-[family-name:var(--font-geist-mono)] font-bold ${isTop ? "text-[15px] text-white" : "text-[13px]"}`}
                        style={
                          isTop
                            ? undefined
                            : { color: `var(${trigger.cssVar})` }
                        }
                      >
                        {trigger.count}x
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Rescan */}
      <div className="px-5 mt-4">
        <Button
          size="lg"
          className="w-full rounded-full font-[family-name:var(--font-plus-jakarta)] font-semibold"
          onClick={() => router.push("/scan")}
        >
          <RotateCw className="w-4 h-4 mr-2" />
          Rescan
        </Button>
      </div>
    </div>
  );
}

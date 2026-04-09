"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { ArrowLeft, Share2, RotateCw, TrendingUp, Zap } from "lucide-react";

export default function ResultsPage() {
  const router = useRouter();

  const emotions = [
    {
      emoji: "😡",
      name: "Anger",
      percentage: 38.2,
      cssVar: "--plutchik-anger",
    },
    {
      emoji: "😢",
      name: "Sadness",
      percentage: 27.5,
      cssVar: "--plutchik-sadness",
    },
    {
      emoji: "😤",
      name: "Contempt",
      percentage: 19.8,
      cssVar: "--plutchik-disgust",
    },
    {
      emoji: "😨",
      name: "Apprehension",
      percentage: 14.5,
      cssVar: "--plutchik-fear",
    },
  ];

  const recentScans = [
    {
      time: "Wed PM",
      emotion: "Anger",
      intensity: 85,
      cssVar: "--plutchik-anger",
    },
    { time: "Wed AM", emotion: "Joy", intensity: 72, cssVar: "--plutchik-joy" },
    {
      time: "Tue PM",
      emotion: "Trust",
      intensity: 68,
      cssVar: "--plutchik-trust",
    },
    { time: "Tue AM", emotion: "Joy", intensity: 78, cssVar: "--plutchik-joy" },
    {
      time: "Mon PM",
      emotion: "Sadness",
      intensity: 45,
      cssVar: "--plutchik-sadness",
    },
  ];

  const triggers = [
    {
      label: "Sibling conflict",
      count: "5x this week",
      cssVar: "--plutchik-anger",
    },
    { label: "Homework time", count: "2x", cssVar: "--plutchik-sadness" },
    { label: "Bedtime routine", count: "2x", cssVar: "--plutchik-disgust" },
  ];

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="flex items-center justify-between p-5">
        <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Anna&apos;s Emotion Analysis</h1>
        <Button variant="ghost" size="icon">
          <Share2 className="w-5 h-5" />
        </Button>
      </header>

      {/* Main Content */}
      <main className="px-5 space-y-5">
        {/* State Badge */}
        <div className="flex justify-center">
          <div
            className="px-6 py-2 rounded-full text-white font-bold text-lg tracking-wide"
            style={{ backgroundColor: "var(--plutchik-anger)" }}
          >
            ANGRY
          </div>
        </div>

        {/* Emotion Sphere + Confidence */}
        <Card className="p-5">
          <div className="flex justify-center mb-3">
            <div className="relative w-40 h-40">
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: `
                    radial-gradient(ellipse at 25% 15%, rgba(255,255,255,0.85) 0%, transparent 35%),
                    radial-gradient(ellipse at 70% 80%, rgba(255,255,255,0.2) 0%, transparent 40%),
                    conic-gradient(
                      from 0deg,
                      var(--plutchik-anger) 0deg,
                      var(--plutchik-anger) 138deg,
                      var(--plutchik-sadness) 138deg,
                      var(--plutchik-sadness) 237deg,
                      var(--plutchik-disgust) 237deg,
                      var(--plutchik-disgust) 308deg,
                      var(--plutchik-fear) 308deg,
                      var(--plutchik-fear) 360deg
                    )
                  `,
                  filter: "blur(8px)",
                }}
              />
              {/* Sharp circle overlay */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `
                    radial-gradient(ellipse at 25% 15%, rgba(255,255,255,0.85) 0%, transparent 35%),
                    radial-gradient(ellipse at 70% 80%, rgba(255,255,255,0.2) 0%, transparent 40%),
                    conic-gradient(
                      from 0deg,
                      var(--plutchik-anger) 0deg,
                      var(--plutchik-anger) 138deg,
                      var(--plutchik-sadness) 138deg,
                      var(--plutchik-sadness) 237deg,
                      var(--plutchik-disgust) 237deg,
                      var(--plutchik-disgust) 308deg,
                      var(--plutchik-fear) 308deg,
                      var(--plutchik-fear) 360deg
                    )
                  `,
                }}
              />
            </div>
          </div>
          <div className="flex justify-center">
            <Badge
              variant="secondary"
              className="px-3 py-1 border-0 shadow-none"
            >
              91% Confidence
            </Badge>
          </div>
        </Card>

        {/* Emotion Breakdown */}
        <Card className="p-5 space-y-4">
          {emotions.map((emotion, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{emotion.emoji}</span>
                  <span className="text-sm font-medium text-foreground">
                    {emotion.name}
                  </span>
                </div>
                <span className="text-sm font-bold text-foreground">
                  {emotion.percentage}%
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${emotion.percentage}%`,
                    backgroundColor: `var(${emotion.cssVar})`,
                    animation: `slideIn 0.8s ease-out ${index * 0.1}s both`,
                  }}
                />
              </div>
            </div>
          ))}
        </Card>

        {/* Description */}
        <Card
          className="p-5 border-l-4"
          style={{ borderLeftColor: "var(--plutchik-anger)" }}
        >
          <p className="text-sm text-foreground">
            <span className="font-semibold">Emotional state:</span> Anna is
            feeling angry and hurt — common during sibling conflicts. The
            anger-sadness blend indicates jealousy.
          </p>
        </Card>

        {/* Emotional State Over Time */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            Emotional State Over Time
          </h3>
          <div className="space-y-2.5">
            {recentScans.map((scan, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-14 flex-shrink-0">
                  {scan.time}
                </span>
                <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${scan.intensity}%`,
                      backgroundColor: `var(${scan.cssVar})`,
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-12 text-right flex-shrink-0">
                  {scan.emotion}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Frequent Triggers */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-muted-foreground" />
            Frequent Triggers
          </h3>
          <div className="flex flex-wrap gap-2">
            {triggers.map((trigger, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted/50 border-l-3"
                style={{ borderLeftColor: `var(${trigger.cssVar})` }}
              >
                <span className="text-xs font-medium text-foreground">
                  {trigger.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {trigger.count}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            size="lg"
            className="flex-1 border-0 shadow-none"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Share
          </Button>
          <Button
            size="lg"
            className="flex-1 shadow-none rounded-full"
            onClick={() => router.push("/scan")}
          >
            <RotateCw className="w-5 h-5 mr-2" />
            Rescan
          </Button>
        </div>

        {/* Scan Details */}
        <div className="text-center text-xs text-muted-foreground space-y-1">
          <p>Scan duration: 3.2s</p>
          <p>Wednesday After School &bull; 3:45 PM</p>
        </div>
      </main>

      <style jsx>{`
        @keyframes slideIn {
          from {
            width: 0;
          }
        }
      `}</style>
    </div>
  );
}

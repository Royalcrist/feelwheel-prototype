"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  BookOpen,
  Activity,
  Sparkles,
  Target,
  AlertTriangle,
  Shield,
  TrendingUp,
  Calendar,
  CloudRain,
  Sprout,
  Leaf,
  Flower2,
} from "lucide-react";

export default function InsightsPage() {
  const router = useRouter();

  const weeklyJourney = [
    {
      week: "Week 1",
      icon: CloudRain,
      iconColor: "text-plutchik-sadness",
      status: "Adjusting",
      detail: "Some sibling tension, learning boundaries",
    },
    {
      week: "Week 2",
      icon: Sprout,
      iconColor: "text-plutchik-trust",
      status: "Small wins",
      detail: "Better at naming feelings",
    },
    {
      week: "Week 3",
      icon: Leaf,
      iconColor: "text-plutchik-trust",
      status: "Growing",
      detail: "Fewer conflicts, more sharing",
    },
    {
      week: "Week 4",
      icon: Flower2,
      iconColor: "text-plutchik-joy",
      status: "Blooming",
      detail: "Learning to express needs calmly",
    },
  ];

  const lifePatterns = [
    {
      emoji: "🏠",
      title: "Home = Mixed Emotions",
      description: "Sibling dynamics cause ups and downs",
      borderVar: "--plutchik-anger",
    },
    {
      emoji: "🎮",
      title: "Playtime = Joy Booster",
      description: "Happiest during play and creative activities",
      borderVar: "--plutchik-joy",
    },
    {
      emoji: "🏫",
      title: "School = Calm & Focused",
      description: "Most balanced emotional state",
      borderVar: "--plutchik-trust",
    },
    {
      emoji: "🌙",
      title: "Evenings = Tension Peaks",
      description: "Conflicts tend to happen after school",
      borderVar: "--plutchik-sadness",
    },
  ];

  const actionableInsights = [
    {
      icon: BookOpen,
      iconColor: "text-plutchik-trust",
      text: "Best time for Anna's homework: Tuesday afternoons when focus and happiness are highest",
      borderVar: "--plutchik-trust",
    },
    {
      icon: Shield,
      iconColor: "text-plutchik-anger",
      text: "Anna's Monday mornings can be challenging — use extra patience and encouragement",
      borderVar: "--plutchik-anger",
    },
    {
      icon: Target,
      iconColor: "text-plutchik-surprise",
      text: "Anna's peak wellness: At home, 2-4 PM, during playtime with friends",
      borderVar: "--plutchik-surprise",
    },
    {
      icon: AlertTriangle,
      iconColor: "text-plutchik-anticipation",
      text: "Watch for: Anna shows stress on Thursday evenings — plan calming activities before bedtime",
      borderVar: "--plutchik-anticipation",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="flex items-center justify-between p-5">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Anna&apos;s Insights</h1>
        <Button variant="ghost" size="icon">
          <BookOpen className="w-5 h-5" />
        </Button>
      </header>

      {/* Main Content */}
      <main className="px-5 space-y-5">
        {/* Title Section */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-foreground">
            Anna&apos;s April Journey
          </h2>
        </div>

        {/* Weekly Journey Timeline */}
        <Card className="p-5">
          <p className="text-sm text-muted-foreground text-center mb-5 italic">
            &ldquo;Anna&apos;s emotional growth this month has been
            wonderful...&rdquo;
          </p>

          <div className="space-y-3">
            {weeklyJourney.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <IconComponent className={`w-7 h-7 ${item.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">
                      {item.week}: {item.status}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Life Patterns Section */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5" /> Key Patterns for Anna
          </h3>

          <div className="space-y-3">
            {lifePatterns.map((pattern, index) => (
              <Card
                key={index}
                className="p-5 border-l-4"
                style={{ borderLeftColor: `var(${pattern.borderVar})` }}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl flex-shrink-0">{pattern.emoji}</div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {pattern.title}
                    </h4>
                    <p className="text-sm text-foreground/80">
                      {pattern.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Actionable Insights Section */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5" /> Insights for Anna
          </h3>

          <div className="space-y-3">
            {actionableInsights.map((insight, index) => {
              const IconComponent = insight.icon;
              return (
                <Card
                  key={index}
                  className="p-5 border-l-4"
                  style={{ borderLeftColor: `var(${insight.borderVar})` }}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <IconComponent
                        className={`w-5 h-5 ${insight.iconColor}`}
                      />
                    </div>
                    <p className="text-sm text-foreground font-medium leading-relaxed">
                      {insight.text}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Growth Metrics */}
        <Card className="p-5">
          <h3 className="text-base font-semibold text-foreground mb-4 text-center flex items-center justify-center gap-2">
            <TrendingUp className="w-5 h-5" /> Anna&apos;s Growth This Month
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-muted/30 rounded-xl">
              <div
                className="text-3xl font-bold"
                style={{ color: "var(--plutchik-trust)" }}
              >
                +40%
              </div>
              <p className="text-xs text-muted-foreground mt-1">Trust levels</p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-xl">
              <div
                className="text-3xl font-bold"
                style={{ color: "var(--plutchik-surprise)" }}
              >
                +60%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Morning positivity
              </p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-xl">
              <div
                className="text-3xl font-bold"
                style={{ color: "var(--plutchik-disgust)" }}
              >
                -35%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Evening anxiety
              </p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-xl">
              <div
                className="text-3xl font-bold"
                style={{ color: "var(--plutchik-anticipation)" }}
              >
                +50%
              </div>
              <p className="text-xs text-muted-foreground mt-1">Social joy</p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            size="lg"
            className="flex-1 border-0 shadow-none"
            onClick={() => router.push("/history")}
          >
            <Calendar className="w-5 h-5 mr-2" />
            View History
          </Button>
          <Button
            size="lg"
            className="flex-1 shadow-none rounded-full"
            onClick={() => router.push("/scan")}
          >
            <Camera className="w-5 h-5 mr-2" />
            New Scan
          </Button>
        </div>
      </main>
    </div>
  );
}

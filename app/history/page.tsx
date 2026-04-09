"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, Calendar, Camera, ChevronDown, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function HistoryPage() {
  const router = useRouter();
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const weekDays = [
    { day: "Mon", emoji: "😢", trend: "down", change: -12, color: "text-red-600" },
    { day: "Tue", emoji: "😊", trend: "up", change: 8, color: "text-green-600" },
    { day: "Wed", emoji: "🌫️", trend: "neutral", change: 0, color: "text-gray-500" },
    { day: "Thu", emoji: "⚡", trend: "up", change: 15, color: "text-green-600" },
    { day: "Fri", emoji: "💙", trend: "neutral", change: 2, color: "text-gray-500" },
    { day: "Sat", emoji: "🎉", trend: "up", change: 22, color: "text-green-600" },
    { day: "Sun", emoji: "😌", trend: "neutral", change: -1, color: "text-gray-500" },
  ];

  const scans = [
    {
      id: 1,
      time: "🌆 Tuesday Evening",
      location: "After School",
      timestamp: "4:30 PM",
      dominant: "😊 Joy (67%)",
      secondary: ["💙 Trust (23%)", "💚 Hope (10%)"],
      confidence: 94,
      duration: "3.2s",
      note: "Happy after playing with friends"
    },
    {
      id: 2,
      time: "🌅 Tuesday Morning",
      location: "Home",
      timestamp: "8:15 AM",
      dominant: "💙 Trust (54%)",
      secondary: ["😊 Joy (31%)", "💚 Anticipation (15%)"],
      confidence: 87,
      duration: "2.8s",
      note: "Excited about school project"
    },
    {
      id: 3,
      time: "🌙 Monday Night",
      location: "Bedtime",
      timestamp: "8:30 PM",
      dominant: "😢 Sadness (43%)",
      secondary: ["😰 Fear (28%)", "💙 Trust (19%)"],
      confidence: 91,
      duration: "4.1s",
      note: "Missing a friend"
    },
  ];

  const emotionTrends = [
    { emoji: "😊", name: "Joy", trend: "up", change: 12, color: "text-yellow-500" },
    { emoji: "💙", name: "Trust", trend: "up", change: 8, color: "text-blue-500" },
    { emoji: "😢", name: "Sadness", trend: "down", change: -15, color: "text-blue-600" },
    { emoji: "😰", name: "Fear", trend: "down", change: -9, color: "text-purple-500" },
    { emoji: "😡", name: "Anger", trend: "neutral", change: 1, color: "text-red-500" },
    { emoji: "🤢", name: "Disgust", trend: "down", change: -5, color: "text-green-700" },
    { emoji: "😮", name: "Surprise", trend: "up", change: 6, color: "text-pink-500" },
    { emoji: "💚", name: "Anticipation", trend: "up", change: 11, color: "text-green-500" },
  ];

  const getTrendIcon = (trend: string) => {
    if (trend === "up") return <TrendingUp className="w-4 h-4" />;
    if (trend === "down") return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = (trend: string) => {
    if (trend === "up") return "text-green-600 bg-green-50";
    if (trend === "down") return "text-red-600 bg-red-50";
    return "text-gray-600 bg-gray-50";
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => router.push("/")}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Emotion History</h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon">
            <Calendar className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 space-y-6">
        {/* LARGER Weekly Timeline */}
        <Card className="p-6 shadow-none border-0">
          <h3 className="text-base font-semibold mb-4 text-foreground">
            This Week's Emotional Journey
          </h3>
          
          {/* Week Days Grid - LARGER with Modern Trends */}
          <div className="grid grid-cols-7 gap-3 mb-4">
            {weekDays.map((day, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className="text-xs font-medium text-muted-foreground">
                  {day.day}
                </div>
                <div className="text-4xl">
                  {day.emoji}
                </div>
                {/* Modern Trend Indicator */}
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${getTrendColor(day.trend)}`}>
                  {getTrendIcon(day.trend)}
                  <span className={`text-xs font-semibold ${day.color}`}>
                    {day.change > 0 ? `+${day.change}%` : day.change < 0 ? `${day.change}%` : "0%"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Overall Trend - Modern Style */}
          <div className="mt-4 p-3 bg-green-50 rounded-lg border-0 shadow-none">
            <div className="flex items-center justify-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <p className="text-sm text-green-700 font-semibold">
                Overall: Trending ↗️ Positive
              </p>
              <span className="text-sm text-green-600 font-bold">+8.2%</span>
            </div>
          </div>
        </Card>

        {/* Individual Emotion Trends */}
        <Card className="p-6 shadow-none border-0">
          <h3 className="text-base font-semibold mb-4 text-foreground">
            Individual Emotion Trends (7 days)
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            {emotionTrends.map((emotion, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/20 border-0 shadow-none hover:bg-muted/30 transition-colors">
                <span className="text-2xl">{emotion.emoji}</span>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-medium text-foreground block">
                    {emotion.name}
                  </span>
                </div>
                {/* Modern Trend Indicator */}
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${getTrendColor(emotion.trend)}`}>
                  {getTrendIcon(emotion.trend)}
                  <span className={`text-xs font-semibold ${
                    emotion.trend === "up" ? "text-green-600" : 
                    emotion.trend === "down" ? "text-red-600" : 
                    "text-gray-600"
                  }`}>
                    {emotion.change > 0 ? `+${emotion.change}%` : emotion.change < 0 ? `${emotion.change}%` : "0%"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Scans Title */}
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">Recent Scans</h3>
          <Badge variant="secondary" className="border-0 shadow-none">{scans.length} scans this week</Badge>
        </div>

        {/* Scan History Cards - Expandable */}
        <div className="space-y-4">
          {scans.map((scan) => (
            <Card 
              key={scan.id} 
              className="shadow-none hover:bg-muted/20 transition-colors cursor-pointer border-0"
              onClick={() => setExpandedCard(expandedCard === scan.id ? null : scan.id)}
            >
              {/* Card Header - Always Visible */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground text-base mb-1">
                      {scan.time}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      📍 {scan.location} • {scan.timestamp}
                    </p>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 text-muted-foreground transition-transform ${
                      expandedCard === scan.id ? "rotate-180" : ""
                    }`}
                  />
                </div>

                {/* Emotion Circle Preview */}
                <div className="flex items-center gap-4">
                  <div 
                    className="w-16 h-16 rounded-full flex-shrink-0 border-0 shadow-none"
                    style={{
                      background: `
                        radial-gradient(ellipse at 25% 15%, rgba(255, 255, 255, 0.8) 0%, transparent 35%),
                        linear-gradient(135deg, #FBBF24, #60A5FA, #A78BFA)
                      `
                    }}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground mb-1">
                      {scan.dominant}
                    </p>
                    <Badge variant="secondary" className="text-xs border-0 shadow-none">
                      {scan.confidence}% confidence
                    </Badge>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedCard === scan.id && (
                  <div className="mt-4 pt-4 border-t space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground mb-2">
                        Secondary Emotions:
                      </p>
                      <div className="space-y-1">
                        {scan.secondary.map((emotion, idx) => (
                          <p key={idx} className="text-sm text-foreground">
                            {emotion}
                          </p>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground mb-1">
                        Scan Details:
                      </p>
                      <p className="text-sm text-foreground">
                        Duration: {scan.duration}
                      </p>
                    </div>

                    <div className="p-3 bg-muted/30 rounded-lg border-0 shadow-none">
                      <p className="text-xs font-semibold text-muted-foreground mb-1">
                        💭 Note:
                      </p>
                      <p className="text-sm text-foreground italic">
                        "{scan.note}"
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* View Insights Button */}
        <Button 
          variant="outline" 
          size="lg" 
          className="w-full border-0 shadow-none"
          onClick={() => router.push("/insights")}
        >
          📈 View Insights
        </Button>
      </main>

      {/* New Scan Button - Fixed at bottom */}
      <div className="fixed bottom-6 left-6 right-6">
        <Button 
          size="lg" 
          className="w-full h-14 text-base font-semibold shadow-none rounded-full"
          onClick={() => router.push("/scan")}
        >
          <Camera className="w-5 h-5 mr-2" />
          NEW SCAN
        </Button>
      </div>
    </div>
  );
}


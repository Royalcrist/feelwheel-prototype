"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

export default function BreathingExercisePage() {
  const router = useRouter();
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [count, setCount] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);
  const totalCycles = 5;

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          // Move to next phase
          if (phase === "inhale") {
            setPhase("hold");
            return 4;
          } else if (phase === "hold") {
            setPhase("exhale");
            return 4;
          } else {
            // Completed one cycle
            setCycleCount((c) => {
              const newCount = c + 1;
              if (newCount >= totalCycles) {
                setIsActive(false);
                return newCount;
              }
              return newCount;
            });
            setPhase("inhale");
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const startExercise = () => {
    setIsActive(true);
    setPhase("inhale");
    setCount(4);
    setCycleCount(0);
  };

  const stopExercise = () => {
    setIsActive(false);
    setPhase("inhale");
    setCount(4);
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale":
        return "from-blue-400 to-cyan-400";
      case "hold":
        return "from-purple-400 to-pink-400";
      case "exhale":
        return "from-green-400 to-emerald-400";
    }
  };

  const getPhaseEmoji = () => {
    switch (phase) {
      case "inhale":
        return "💨";
      case "hold":
        return "⏸️";
      case "exhale":
        return "😌";
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case "inhale":
        return "Breathe In";
      case "hold":
        return "Hold";
      case "exhale":
        return "Breathe Out";
    }
  };

  const isCompleted = cycleCount >= totalCycles && !isActive;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Breathing Exercise</h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="w-full max-w-md space-y-8">
          {/* Instructions */}
          {!isActive && cycleCount === 0 && (
            <div className="text-center space-y-3">
              <div className="text-6xl mb-4">🫁</div>
              <h2 className="text-xl font-semibold text-foreground">
                Calm Breathing
              </h2>
              <p className="text-sm text-muted-foreground">
                This exercise helps calm the mind and body. Follow the breathing
                pattern for 5 cycles.
              </p>
              <div className="bg-muted/30 rounded-2xl p-4 space-y-2 text-left">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💨</span>
                  <div>
                    <p className="text-sm font-medium">Breathe In</p>
                    <p className="text-xs text-muted-foreground">
                      Count to 4
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⏸️</span>
                  <div>
                    <p className="text-sm font-medium">Hold</p>
                    <p className="text-xs text-muted-foreground">
                      Count to 4
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">😌</span>
                  <div>
                    <p className="text-sm font-medium">Breathe Out</p>
                    <p className="text-xs text-muted-foreground">
                      Count to 4
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Breathing Animation */}
          {isActive && (
            <div className="text-center space-y-6">
              {/* Animated Circle */}
              <div className="flex justify-center">
                <div
                  className={`relative w-64 h-64 rounded-full bg-gradient-to-br ${getPhaseColor()} transition-all duration-1000 flex items-center justify-center ${
                    phase === "inhale"
                      ? "scale-110"
                      : phase === "exhale"
                      ? "scale-90"
                      : "scale-100"
                  }`}
                  style={{
                    boxShadow: `0 0 60px ${
                      phase === "inhale"
                        ? "rgba(59, 130, 246, 0.5)"
                        : phase === "hold"
                        ? "rgba(168, 85, 247, 0.5)"
                        : "rgba(34, 197, 94, 0.5)"
                    }`,
                  }}
                >
                  <div className="text-white text-center">
                    <div className="text-6xl mb-2">{getPhaseEmoji()}</div>
                    <div className="text-7xl font-bold">{count}</div>
                  </div>
                </div>
              </div>

              {/* Phase Text */}
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  {getPhaseText()}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Cycle {cycleCount + 1} of {totalCycles}
                </p>
              </div>

              {/* Progress Dots */}
              <div className="flex justify-center gap-2">
                {[...Array(totalCycles)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i < cycleCount
                        ? "bg-primary"
                        : i === cycleCount
                        ? "bg-primary/50"
                        : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Completion Screen */}
          {isCompleted && (
            <div className="text-center space-y-6">
              <div className="text-6xl mb-4">✨</div>
              <h2 className="text-2xl font-semibold text-foreground">
                Great Job!
              </h2>
              <p className="text-sm text-muted-foreground">
                You completed {totalCycles} breathing cycles. How do you feel?
              </p>
              
              {/* Feeling Options */}
              <div className="grid grid-cols-3 gap-3">
                <button className="p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-colors">
                  <div className="text-3xl mb-1">😊</div>
                  <div className="text-xs">Better</div>
                </button>
                <button className="p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-colors">
                  <div className="text-3xl mb-1">😌</div>
                  <div className="text-xs">Calm</div>
                </button>
                <button className="p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-colors">
                  <div className="text-3xl mb-1">🙂</div>
                  <div className="text-xs">Same</div>
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            {!isActive && !isCompleted && (
              <Button
                size="lg"
                className="w-full rounded-full shadow-none"
                onClick={startExercise}
              >
                Start Exercise
              </Button>
            )}

            {isActive && (
              <Button
                size="lg"
                variant="outline"
                className="w-full rounded-full border-0 shadow-none"
                onClick={stopExercise}
              >
                Stop
              </Button>
            )}

            {isCompleted && (
              <>
                <Button
                  size="lg"
                  className="w-full rounded-full shadow-none"
                  onClick={startExercise}
                >
                  Do Another Round
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full rounded-full border-0 shadow-none"
                  onClick={() => router.back()}
                >
                  Back to Chat
                </Button>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}


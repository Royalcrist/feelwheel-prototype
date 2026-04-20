"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { useState } from "react";

export default function JournalPromptPage() {
  const router = useRouter();
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const prompts = [
    {
      emoji: "🌟",
      question: "What made the child smile today?",
      examples: [
        "Playing with friends",
        "Learning something new",
        "A fun activity",
        "Time with family",
      ],
    },
    {
      emoji: "💭",
      question: "What was challenging today?",
      examples: [
        "Sharing toys",
        "Following instructions",
        "Trying something new",
        "Waiting their turn",
      ],
    },
    {
      emoji: "💖",
      question: "Who did they enjoy being with?",
      examples: [
        "Best friend",
        "Siblings",
        "Teacher",
        "Parents",
      ],
    },
    {
      emoji: "🎨",
      question: "What activity brought them joy?",
      examples: [
        "Drawing or coloring",
        "Playing outside",
        "Reading books",
        "Building things",
      ],
    },
  ];

  const currentPrompt = prompts[currentPromptIndex];

  const handleNext = () => {
    if (currentPromptIndex < prompts.length - 1) {
      setCurrentPromptIndex(currentPromptIndex + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleSkip = () => {
    handleNext();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Reflection Journal</h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-20">
        {!isCompleted ? (
          <div className="max-w-md mx-auto space-y-6">
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Question {currentPromptIndex + 1} of {prompts.length}</span>
                <span>{Math.round(((currentPromptIndex + 1) / prompts.length) * 100)}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{
                    width: `${((currentPromptIndex + 1) / prompts.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Prompt Card */}
            <Card className="p-8 border-0 shadow-none bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="text-center space-y-4">
                <div className="text-6xl">{currentPrompt.emoji}</div>
                <h2 className="text-xl font-semibold text-foreground">
                  {currentPrompt.question}
                </h2>
              </div>
            </Card>

            {/* Examples */}
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground text-center">
                Common responses:
              </p>
              <div className="grid grid-cols-2 gap-3">
                {currentPrompt.examples.map((example, index) => (
                  <button
                    key={index}
                    className="p-4 bg-muted/30 rounded-2xl text-left hover:bg-muted/50 transition-colors"
                    onClick={handleNext}
                  >
                    <p className="text-sm font-medium text-foreground">
                      {example}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Text Input (Mock) */}
            <Card className="p-4 border-0 shadow-none">
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground">
                  Or write your own:
                </label>
                <div className="min-h-[120px] p-4 bg-muted/20 rounded-xl text-sm text-muted-foreground">
                  [Type your thoughts here...]
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                className="flex-1 rounded-full border-0 shadow-none"
                onClick={handleSkip}
              >
                Skip
              </Button>
              <Button
                size="lg"
                className="flex-1 rounded-full shadow-none"
                onClick={handleNext}
              >
                Next
              </Button>
            </div>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2 pt-4">
              {prompts.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i <= currentPromptIndex ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          // Completion Screen
          <div className="max-w-md mx-auto text-center space-y-6 pt-12">
            <div className="text-6xl mb-4">✨</div>
            <h2 className="text-2xl font-semibold text-foreground">
              Reflection Complete!
            </h2>
            <p className="text-sm text-muted-foreground">
              Thank you for taking time to reflect on the child's day. These
              observations help track emotional patterns and growth.
            </p>

            {/* Summary Cards */}
            <div className="space-y-3 pt-6">
              <Card className="p-5 border-0 shadow-none bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">📊</div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground">
                      Journal entry saved
                    </p>
                    <p className="text-xs text-muted-foreground">
                      View in History for insights
                    </p>
                  </div>
                  <Check className="w-5 h-5 text-green-600 ml-auto" />
                </div>
              </Card>

              <Card className="p-5 border-0 shadow-none bg-gradient-to-r from-blue-50 to-cyan-50">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">💡</div>
                  <div className="text-left flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      Insight unlocked
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Positive social interactions detected
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-6">
              <Button
                size="lg"
                className="w-full rounded-full shadow-none"
                onClick={() => router.push("/insights")}
              >
                View Insights
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full rounded-full border-0 shadow-none"
                onClick={() => router.back()}
              >
                Back to Chat
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


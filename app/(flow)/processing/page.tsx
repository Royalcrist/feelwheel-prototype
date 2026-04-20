"use client";

import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

export default function ProcessingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: "Color zones detected", icon: "🎨" },
    { label: "Measuring positions...", icon: "📏" },
    { label: "Computing emotions...", icon: "🧠" },
  ];

  useEffect(() => {
    // Simulate processing progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Redirect to results after completion
          setTimeout(() => {
            router.push("/results");
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 60);

    // Update current step based on progress
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <h1 className="text-2xl font-bold text-center text-foreground">EST Scanner</h1>

        {/* Detection Frame Animation */}
        <div className="flex justify-center">
          <div className="relative w-48 h-48">
            {/* Pulsing Frame */}
            <div className="absolute inset-0 border-4 border-dashed border-primary rounded-2xl animate-pulse" />
            
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-xl" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-xl" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-xl" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-xl" />
            
            {/* Center Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl animate-bounce">⚡</div>
            </div>
          </div>
        </div>

        {/* Status Text */}
        <div className="text-center">
          <p className="text-lg font-medium text-foreground">Analyzing emotions...</p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={progress} className="h-3" />
          <p className="text-center text-sm text-muted-foreground">{progress}%</p>
        </div>

        {/* Processing Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                index <= currentStep
                  ? "bg-primary/10 text-foreground"
                  : "bg-muted/30 text-muted-foreground"
              }`}
            >
              <div className="text-2xl">{step.icon}</div>
              <p className="flex-1 text-sm font-medium">{step.label}</p>
              {index < currentStep ? (
                <Check className="w-5 h-5 text-green-600" />
              ) : index === currentStep ? (
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


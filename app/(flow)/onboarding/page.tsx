"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Pencil, Sparkles } from "lucide-react";

interface NotificationSlot {
  label: string;
  hour: number;
  minute: number;
}

const DEFAULT_SCHEDULES: Record<number, NotificationSlot[]> = {
  1: [{ label: "Evening", hour: 19, minute: 0 }],
  2: [
    { label: "Morning", hour: 9, minute: 0 },
    { label: "Evening", hour: 19, minute: 0 },
  ],
  3: [
    { label: "Morning", hour: 9, minute: 0 },
    { label: "Afternoon", hour: 14, minute: 0 },
    { label: "Evening", hour: 19, minute: 0 },
  ],
  4: [
    { label: "Morning", hour: 8, minute: 0 },
    { label: "Late morning", hour: 11, minute: 30 },
    { label: "Afternoon", hour: 15, minute: 30 },
    { label: "Evening", hour: 19, minute: 30 },
  ],
};

function formatTime(slot: NotificationSlot) {
  const period = slot.hour >= 12 ? "PM" : "AM";
  const hour12 =
    slot.hour === 0 ? 12 : slot.hour > 12 ? slot.hour - 12 : slot.hour;
  const minute = slot.minute.toString().padStart(2, "0");
  return `${hour12}:${minute} ${period}`;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [frequency, setFrequency] = useState<number>(2);
  const [schedule, setSchedule] = useState<NotificationSlot[]>(
    DEFAULT_SCHEDULES[2],
  );
  const [editing, setEditing] = useState<number | null>(null);

  const selectFrequency = (n: number) => {
    setFrequency(n);
    setSchedule(DEFAULT_SCHEDULES[n]);
  };

  return (
    <div className="relative min-h-screen bg-background pb-10">
      <header className="flex items-center justify-between px-5 pt-5">
        <button
          onClick={() => {
            if (step === 1) router.back();
            else setStep((step - 1) as 1 | 2);
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: step === i ? 22 : 8,
                background: step === i ? "var(--primary)" : "var(--border)",
              }}
            />
          ))}
        </div>
        <div className="w-10" />
      </header>

      {step === 1 && (
        <section className="px-6 pt-10">
          <p className="text-[12px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
            Step 1
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-[32px] font-bold leading-tight">
            How often will you check in with Anna?
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
            A gentle rhythm works best. Two check-ins give the clearest picture
            without feeling like a chore.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((n) => {
              const isSelected = frequency === n;
              const isRecommended = n === 2;
              return (
                <button
                  key={n}
                  onClick={() => selectFrequency(n)}
                  className="relative flex aspect-square flex-col items-center justify-center rounded-[24px] transition active:scale-[0.98]"
                  style={{
                    background: isSelected
                      ? "color-mix(in oklch, var(--primary) 18%, white)"
                      : "var(--card)",
                    border: isSelected
                      ? "2px solid var(--primary)"
                      : "1px solid var(--border)",
                    boxShadow: isSelected
                      ? "0 8px 24px oklch(0.7 0.18 35 / 0.25)"
                      : "var(--shadow-sm)",
                  }}
                >
                  {isRecommended && (
                    <span
                      className="absolute -top-2 right-3 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider"
                      style={{
                        background: "var(--primary)",
                        color: "white",
                      }}
                    >
                      Recommended
                    </span>
                  )}
                  <span
                    className="font-[family-name:var(--font-fraunces)] text-[44px] font-bold leading-none"
                    style={{
                      color: isSelected
                        ? "var(--primary)"
                        : "var(--foreground)",
                    }}
                  >
                    {n}
                  </span>
                  <span className="mt-1 text-[12px] font-medium text-muted-foreground">
                    per day
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setStep(2)}
            className="mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-[14px] font-semibold text-white active:scale-[0.99]"
          >
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      )}

      {step === 2 && (
        <section className="px-6 pt-10">
          <p className="text-[12px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
            Step 2
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-[28px] font-bold leading-tight">
            When would you like reminders?
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
            Tap a time to adjust it.
          </p>

          <div className="mt-8 space-y-2">
            {schedule.map((slot, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-2xl bg-card px-4 py-3 ring-1 ring-border"
              >
                <div>
                  <p className="text-[11px] font-medium tracking-wider uppercase text-muted-foreground">
                    {slot.label}
                  </p>
                  <p className="font-[family-name:var(--font-geist-mono)] text-[18px] font-semibold">
                    {formatTime(slot)}
                  </p>
                </div>
                <button
                  onClick={() => setEditing(editing === i ? null : i)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-border"
                  aria-label="Edit time"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {editing !== null && (
            <div className="mt-4 rounded-2xl bg-muted/60 p-4 text-center">
              <input
                type="time"
                value={`${schedule[editing].hour
                  .toString()
                  .padStart(2, "0")}:${schedule[editing].minute
                  .toString()
                  .padStart(2, "0")}`}
                onChange={(e) => {
                  const [h, m] = e.target.value.split(":").map(Number);
                  const next = [...schedule];
                  next[editing] = { ...next[editing], hour: h, minute: m };
                  setSchedule(next);
                }}
                className="rounded-xl bg-white px-4 py-2 text-[16px] ring-1 ring-border outline-none"
              />
            </div>
          )}

          <button
            onClick={() => setStep(3)}
            className="mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-[14px] font-semibold text-white active:scale-[0.99]"
          >
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      )}

      {step === 3 && (
        <section className="flex flex-col items-center px-6 pt-16">
          <div
            className="flex h-28 w-28 items-center justify-center rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, var(--plutchik-joy), var(--plutchik-anticipation), var(--plutchik-anger), var(--plutchik-disgust), var(--plutchik-sadness), var(--plutchik-surprise), var(--plutchik-fear), var(--plutchik-trust), var(--plutchik-joy))",
            }}
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background">
              <Check className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="mt-8 font-[family-name:var(--font-fraunces)] text-[32px] font-bold leading-tight text-center">
            Ready when you are.
          </h1>
          <p className="mt-3 text-center text-[14px] leading-relaxed text-muted-foreground">
            We&apos;ll nudge you {frequency} time{frequency > 1 ? "s" : ""} a
            day. You can change this anytime in settings.
          </p>
          <div className="mt-6 flex items-center gap-1.5 rounded-full bg-[color-mix(in_oklch,var(--accent)_18%,white)] px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <p className="text-[12px] font-medium">
              First check-in waiting at home
            </p>
          </div>
          <button
            onClick={() => router.push("/")}
            className="mt-12 w-full rounded-full bg-primary py-3.5 text-[14px] font-semibold text-white active:scale-[0.99]"
          >
            Go to home
          </button>
        </section>
      )}
    </div>
  );
}

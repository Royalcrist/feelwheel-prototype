"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Settings, Sparkles } from "lucide-react";
import { ProgressRing } from "@/components/dashboard/progress-ring";
import {
  TimelineCard,
  type TimelineEntry,
} from "@/components/dashboard/timeline-card";
import { PLUTCHIK_HEX } from "@/lib/plutchik/geometry";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "this morning";
  if (h < 17) return "this afternoon";
  if (h < 21) return "this evening";
  return "tonight";
}

const TODAY_SEGMENTS = [
  { filled: true, color: PLUTCHIK_HEX.joy },
  { filled: true, color: PLUTCHIK_HEX.anger },
  { filled: false },
  { filled: false },
];

const SAMPLE_ENTRIES: { date: string; items: TimelineEntry[] }[] = [
  {
    date: "Today",
    items: [
      {
        id: "1",
        childName: "Anna",
        feeling: "Jealousy",
        time: "3:42 PM",
        bodyPreview: "Tight chest, pounding head after sibling argument.",
        color: PLUTCHIK_HEX.anger,
      },
      {
        id: "2",
        childName: "Anna",
        feeling: "Delight",
        time: "10:12 AM",
        bodyPreview: "Warm, energized, playing outside.",
        color: PLUTCHIK_HEX.joy,
      },
    ],
  },
  {
    date: "Yesterday",
    items: [
      {
        id: "3",
        childName: "Anna",
        feeling: "Calm",
        time: "7:50 PM",
        bodyPreview: "Soft, relaxed — bedtime story.",
        color: PLUTCHIK_HEX.trust,
      },
    ],
  },
  {
    date: "Mon Apr 14",
    items: [
      {
        id: "4",
        childName: "Anna",
        feeling: "Curious",
        time: "2:05 PM",
        bodyPreview: "Tingling and focused during art class.",
        color: PLUTCHIK_HEX.surprise,
      },
      {
        id: "5",
        childName: "Anna",
        feeling: "Sorry",
        time: "8:18 AM",
        bodyPreview: "Heavy in her stomach after dropping the glass.",
        color: PLUTCHIK_HEX.sadness,
      },
    ],
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen bg-background pb-24">
      {/* Soft atmospheric background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-20 -right-20 h-72 w-72 rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklch, var(--accent) 35%, transparent), transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full opacity-35"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklch, var(--magic) 25%, transparent), transparent 70%)",
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-5 pt-6">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-4 w-4 text-primary" />
          <h1 className="font-[family-name:var(--font-fraunces)] text-[20px] font-semibold">
            FeelWheel
          </h1>
        </div>
        <Link
          href="/settings"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted"
          aria-label="Settings"
        >
          <Settings className="h-5 w-5" />
        </Link>
      </header>

      {/* Hero */}
      <section className="relative z-10 mt-6 flex flex-col items-center px-5">
        <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
          Check-in
        </p>
        <h2 className="mt-2 text-center font-[family-name:var(--font-fraunces)] text-[26px] font-semibold leading-tight">
          How is Anna feeling {greeting()}?
        </h2>

        <div className="mt-6">
          <ProgressRing
            segments={TODAY_SEGMENTS}
            childName="Anna"
            onScan={() => router.push("/scan")}
          />
        </div>

        {/* Summary chip */}
        <div
          className="mt-6 flex items-center gap-1.5 rounded-full px-4 py-1.5"
          style={{
            background: `color-mix(in oklch, ${PLUTCHIK_HEX.anger} 8%, white)`,
            border: `1px solid color-mix(in oklch, ${PLUTCHIK_HEX.anger} 24%, var(--border))`,
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: PLUTCHIK_HEX.anger }}
          />
          <p className="text-[12px] font-medium">
            Today: mostly{" "}
            <span style={{ color: PLUTCHIK_HEX.anger, fontWeight: 600 }}>
              anger
            </span>{" "}
            with rising{" "}
            <span
              style={{
                color: PLUTCHIK_HEX.sadness,
                fontWeight: 600,
              }}
            >
              sadness
            </span>
          </p>
        </div>

        {/* Explore CTA */}
        <Link
          href="/orrery"
          className="mt-3 text-[11px] font-medium tracking-wide text-primary"
        >
          Explore latest scan →
        </Link>
      </section>

      {/* Timeline */}
      <section className="relative z-10 mt-8 px-5">
        {SAMPLE_ENTRIES.map((group) => (
          <div key={group.date} className="mb-5">
            <div className="sticky top-0 z-10 -mx-5 bg-background/90 px-5 py-2 backdrop-blur-md">
              <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-muted-foreground">
                {group.date}
              </p>
            </div>
            <div className="mt-1 space-y-2">
              {group.items.map((entry) => (
                <Link key={entry.id} href="/insights">
                  <TimelineCard entry={entry} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

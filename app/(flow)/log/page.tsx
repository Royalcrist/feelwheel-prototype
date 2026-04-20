"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, Heart, PenLine, UserRound } from "lucide-react";
import { useFlow } from "@/lib/flow/store";
import { detectedDyad } from "@/lib/plutchik/dyads";
import { TagRow } from "@/components/log/tag-row";
import { VoiceMemo } from "@/components/log/voice-memo";
import { useMemo, useState } from "react";
import { PLUTCHIK_HEX } from "@/lib/plutchik/geometry";
import type { PlutchikEmotion } from "@/lib/plutchik/geometry";

const DOING_OPTIONS = [
  "Playing",
  "Eating",
  "Studying",
  "Resting",
  "Outside",
  "Screen time",
];
const WHO_OPTIONS = ["Sister", "Mom", "Dad", "Friend", "Alone"];
const WHERE_OPTIONS = ["Living room", "Bedroom", "School", "Park", "Car"];

export default function LogPage() {
  const router = useRouter();
  const scan = useFlow((s) => s.scan);
  const log = useFlow((s) => s.log);
  const toggleTag = useFlow((s) => s.toggleTag);
  const setJournalText = useFlow((s) => s.setJournalText);
  const reset = useFlow((s) => s.reset);

  const dyad = useMemo(
    () => detectedDyad(scan.intensities),
    [scan.intensities],
  );
  const feeling = dyad?.parentName ?? "mixed feelings";
  const top = Object.entries(scan.intensities).sort(
    (a, b) => b[1] - a[1],
  )[0][0] as PlutchikEmotion;
  const accent = PLUTCHIK_HEX[top];

  const [showText, setShowText] = useState(false);
  const time = new Date(scan.timestamp).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-5 pb-3">
        <button
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="font-[family-name:var(--font-fraunces)] text-[16px] font-semibold">
          Log moment
        </h1>
        <div className="w-10" />
      </header>

      {/* Hero strip */}
      <section className="px-5 mt-1">
        <div
          className="flex items-center gap-3 rounded-[24px] p-4"
          style={{
            background: `linear-gradient(135deg, color-mix(in oklch, ${accent} 14%, white), color-mix(in oklch, ${accent} 4%, white))`,
            border: `1px solid color-mix(in oklch, ${accent} 30%, var(--border))`,
          }}
        >
          {/* Morphed jellyfish silhouette */}
          <svg viewBox="0 0 64 64" className="h-14 w-14 flex-shrink-0">
            <defs>
              <radialGradient id="jelly-hero" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.85" />
                <stop offset="100%" stopColor={accent} stopOpacity="0.2" />
              </radialGradient>
            </defs>
            <path
              d="M10 30 Q 10 14 32 14 Q 54 14 54 30 L 54 40 Q 46 44 40 36 Q 32 44 24 36 Q 18 44 10 40 Z"
              fill="url(#jelly-hero)"
            />
            <path
              d="M20 42 Q 18 54 22 62"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M32 44 Q 34 56 30 62"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M44 42 Q 48 54 42 62"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </svg>
          <div className="flex-1">
            <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-muted-foreground">
              Anna felt
            </p>
            <p className="font-[family-name:var(--font-fraunces)] text-[22px] font-semibold leading-tight">
              {feeling}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{time}</p>
          </div>
        </div>
      </section>

      {/* Journal pill */}
      <section className="px-5 mt-5">
        <p className="text-[13px] font-medium mb-2">Add a note</p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowText((v) => !v)}
            aria-label="Write"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--primary)_8%,white)] ring-1 ring-primary/20 active:scale-95"
          >
            <PenLine className="h-4 w-4 text-primary" />
          </button>
          <button
            aria-label="Photo"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--primary)_8%,white)] ring-1 ring-primary/20 active:scale-95"
          >
            <Camera className="h-4 w-4 text-primary" />
          </button>
          <VoiceMemo onSave={() => {}} />
        </div>
        {showText && (
          <textarea
            value={log.journalText}
            onChange={(e) => setJournalText(e.target.value)}
            placeholder="What happened?"
            rows={3}
            className="mt-2 w-full resize-none rounded-2xl bg-card p-3 text-[14px] outline-none ring-1 ring-border focus:ring-primary/40"
          />
        )}
      </section>

      {/* Tag rows */}
      <section className="mt-6 space-y-5">
        <TagRow
          label="What was Anna doing?"
          options={DOING_OPTIONS}
          selected={log.tags.doing}
          onToggle={(t) => toggleTag("doing", t)}
          color={accent}
        />
        <TagRow
          label="Who was she with?"
          options={WHO_OPTIONS}
          selected={log.tags.who}
          onToggle={(t) => toggleTag("who", t)}
          color={accent}
        />
        <TagRow
          label="Where?"
          options={WHERE_OPTIONS}
          selected={log.tags.where}
          onToggle={(t) => toggleTag("where", t)}
          color={accent}
        />
      </section>

      {/* Body CTA */}
      <section className="px-5 mt-7">
        <button
          onClick={() => router.push("/log/body")}
          className="flex w-full items-center gap-3 rounded-[24px] bg-card p-4 ring-1 ring-border active:scale-[0.99] transition-transform"
        >
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl"
            style={{
              background: `color-mix(in oklch, ${accent} 15%, white)`,
            }}
          >
            <UserRound className="h-5 w-5" style={{ color: accent }} />
          </div>
          <div className="flex-1 text-left">
            <p className="text-[14px] font-semibold">Add physical sensations</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {log.bodyPins.length > 0
                ? `${log.bodyPins.length} spot${log.bodyPins.length > 1 ? "s" : ""} marked`
                : "Where does Anna feel it in her body?"}
            </p>
          </div>
          <Heart className="h-4 w-4 text-muted-foreground" />
        </button>
      </section>

      {/* Save pill */}
      <div className="fixed inset-x-0 bottom-0 z-10 bg-gradient-to-t from-background via-background/95 to-transparent px-5 pb-[calc(env(safe-area-inset-bottom)+16px)] pt-4">
        <button
          onClick={() => {
            reset();
            router.push("/");
          }}
          className="w-full rounded-full bg-primary py-3.5 text-[14px] font-semibold text-white active:scale-[0.99] transition-transform shadow-[0_8px_24px_oklch(0.7_0.18_35/0.35)]"
        >
          Save
        </button>
      </div>
    </div>
  );
}

"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DyadDrawer } from "./dyad-drawer";
import type { PlutchikDyad } from "@/lib/plutchik/dyads";
import type { PlutchikEmotion } from "@/lib/plutchik/geometry";

interface CanvasShellProps {
  title: string;
  childName: string;
  strongest: PlutchikEmotion;
  strongestValue: number;
  dyad: PlutchikDyad | undefined;
  onConfirmDyad: (v: "yes" | "no" | "maybe") => void;
  children: React.ReactNode;
}

export function CanvasShell({
  title,
  childName,
  strongest,
  strongestValue,
  dyad,
  onConfirmDyad,
  children,
}: CanvasShellProps) {
  const router = useRouter();
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "var(--canvas-bg)" }}
    >
      {/* Header */}
      <header className="pointer-events-none relative z-10 flex items-center justify-between px-4 pt-5">
        <button
          onClick={() => router.push("/")}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/15 text-white"
          aria-label="Back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="pointer-events-auto rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/15 px-3 py-1.5">
          <p className="text-[11px] font-medium tracking-wide text-white/90">
            {title}
          </p>
        </div>
        <div className="w-10" />
      </header>

      {/* Accessibility / glanceability text summary */}
      <div className="pointer-events-none relative z-10 mt-3 px-5">
        <p className="text-center text-[12px] leading-snug text-white/65">
          {childName}&apos;s strongest feeling is{" "}
          <span
            className="font-semibold text-white"
            style={{ color: `var(--plutchik-${strongest})` }}
          >
            {strongest}
          </span>{" "}
          <span className="font-[family-name:var(--font-geist-mono)] text-white/80">
            ({strongestValue})
          </span>
        </p>
      </div>

      {/* Canvas — absolute fill under chrome */}
      <div className="absolute inset-0 z-0">{children}</div>

      {/* Dyad drawer */}
      <DyadDrawer
        dyad={dyad}
        childName={childName}
        onConfirm={(v) => {
          setConfirmed(true);
          onConfirmDyad(v);
        }}
        onContinue={() => router.push("/log")}
      />

      {/* Continue button if no dyad */}
      {!dyad && !confirmed && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-20 flex justify-center px-4">
          <button
            onClick={() => router.push("/log")}
            className="pointer-events-auto rounded-full bg-white text-[oklch(0.15_0.02_270)] px-8 py-3 text-[14px] font-semibold shadow-[0_8px_40px_oklch(0_0_0/0.35)]"
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Check, HelpCircle, X } from "lucide-react";
import type { PlutchikDyad } from "@/lib/plutchik/dyads";

interface DyadDrawerProps {
  dyad: PlutchikDyad | undefined;
  childName: string;
  onConfirm: (value: "yes" | "no" | "maybe") => void;
  onContinue: () => void;
  delayMs?: number;
}

export function DyadDrawer({
  dyad,
  childName,
  onConfirm,
  onContinue,
  delayMs = 1200,
}: DyadDrawerProps) {
  const [visible, setVisible] = useState(false);
  const [choice, setChoice] = useState<"yes" | "no" | "maybe" | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs]);

  if (!dyad) return null;

  const pickAction = (v: "yes" | "no" | "maybe") => {
    setChoice(v);
    onConfirm(v);
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center pb-[calc(env(safe-area-inset-bottom)+16px)] px-4 transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
      }}
    >
      <div className="pointer-events-auto w-full max-w-[400px] rounded-[28px] bg-[oklch(0.15_0.02_270_/_0.92)] backdrop-blur-xl ring-1 ring-white/10 shadow-[0_8px_40px_oklch(0_0_0/0.35)] p-4">
        <p className="text-[10px] font-medium tracking-[0.15em] uppercase text-white/50">
          Possible blend
        </p>
        <p className="mt-1 font-[family-name:var(--font-fraunces)] text-[22px] font-semibold leading-tight text-white">
          {dyad.parentName}
          {dyad.parentName !== dyad.name && (
            <span className="ml-2 text-[12px] font-normal text-white/50">
              ({dyad.name})
            </span>
          )}
        </p>
        <p className="mt-1 text-[13px] leading-snug text-white/75">
          {dyad.definition}
        </p>
        <p className="mt-2 text-[12px] text-white/55">
          Does this fit how {childName} feels right now?
        </p>

        {choice === null ? (
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => pickAction("yes")}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-white text-[oklch(0.15_0.02_270)] py-2 text-[13px] font-semibold active:scale-[0.98] transition-transform"
            >
              <Check className="h-4 w-4" /> Yes
            </button>
            <button
              onClick={() => pickAction("maybe")}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-white/10 text-white py-2 text-[13px] font-medium ring-1 ring-white/15 active:scale-[0.98] transition-transform"
            >
              <HelpCircle className="h-4 w-4" /> Maybe
            </button>
            <button
              onClick={() => pickAction("no")}
              className="flex items-center justify-center rounded-full bg-white/5 text-white/70 px-3 py-2 text-[13px] ring-1 ring-white/10 active:scale-[0.98] transition-transform"
              aria-label="Not quite"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={onContinue}
            className="mt-3 w-full rounded-full bg-[var(--primary)] py-2.5 text-[14px] font-semibold text-white active:scale-[0.99] transition-transform"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}

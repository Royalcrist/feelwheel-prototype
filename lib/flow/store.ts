"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { PlutchikEmotion } from "@/lib/plutchik/geometry";
import type { PlutchikDyad } from "@/lib/plutchik/dyads";
import { ANNA_JEALOUSY_SCAN, type Scan } from "@/lib/mock-scan";

export interface BodyPin {
  region: string;
  position: [number, number, number];
  valence: number; // -1..1 (unpleasant → pleasant)
  intensity: number; // 0..1
  tags: string[];
}

export interface LogDraft {
  journalText: string;
  photoUrl: string | null;
  voiceUrl: string | null;
  tags: {
    doing: string[];
    who: string[];
    where: string[];
  };
  bodyPins: BodyPin[];
}

interface FlowState {
  scan: Scan;
  dyadConfirmed: "yes" | "no" | "maybe" | null;
  log: LogDraft;
  setScan: (s: Scan) => void;
  confirmDyad: (v: "yes" | "no" | "maybe") => void;
  setJournalText: (t: string) => void;
  toggleTag: (category: "doing" | "who" | "where", tag: string) => void;
  addBodyPin: (pin: BodyPin) => void;
  removeBodyPin: (region: string) => void;
  reset: () => void;
}

const emptyLog: LogDraft = {
  journalText: "",
  photoUrl: null,
  voiceUrl: null,
  tags: { doing: [], who: [], where: [] },
  bodyPins: [],
};

export const useFlow = create<FlowState>()(
  persist(
    (set) => ({
      scan: ANNA_JEALOUSY_SCAN,
      dyadConfirmed: null,
      log: emptyLog,
      setScan: (s) => set({ scan: s, dyadConfirmed: null }),
      confirmDyad: (v) => set({ dyadConfirmed: v }),
      setJournalText: (t) =>
        set((state) => ({ log: { ...state.log, journalText: t } })),
      toggleTag: (category, tag) =>
        set((state) => {
          const current = state.log.tags[category];
          const next = current.includes(tag)
            ? current.filter((t) => t !== tag)
            : [...current, tag];
          return {
            log: {
              ...state.log,
              tags: { ...state.log.tags, [category]: next },
            },
          };
        }),
      addBodyPin: (pin) =>
        set((state) => ({
          log: {
            ...state.log,
            bodyPins: [
              ...state.log.bodyPins.filter((p) => p.region !== pin.region),
              pin,
            ],
          },
        })),
      removeBodyPin: (region) =>
        set((state) => ({
          log: {
            ...state.log,
            bodyPins: state.log.bodyPins.filter((p) => p.region !== region),
          },
        })),
      reset: () => set({ dyadConfirmed: null, log: emptyLog }),
    }),
    {
      name: "feelwheel-flow",
      storage: createJSONStorage(() => {
        if (typeof window === "undefined") {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return localStorage;
      }),
      partialize: (state) => ({ log: state.log }),
    },
  ),
);

export function topIntensities(scan: Scan, n = 2): [PlutchikEmotion, number][] {
  return (Object.entries(scan.intensities) as [PlutchikEmotion, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, n);
}

export function dyadFromScan(scan: Scan): [PlutchikEmotion, PlutchikEmotion] {
  const top = topIntensities(scan, 2);
  return [top[0][0], top[1][0]];
}

export function dyadDefinitionForScan(
  scan: Scan,
  all: PlutchikDyad[],
): PlutchikDyad | undefined {
  const [a, b] = dyadFromScan(scan);
  const [s1, s2] = a < b ? [a, b] : [b, a];
  return all.find((d) => d.primaries[0] === s1 && d.primaries[1] === s2);
}

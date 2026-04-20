"use client";

import dynamic from "next/dynamic";
import { useFlow } from "@/lib/flow/store";
import { CanvasShell } from "@/components/canvas/canvas-shell";
import { detectedDyad } from "@/lib/plutchik/dyads";
import { useMemo } from "react";
import type { PlutchikEmotion } from "@/lib/plutchik/geometry";

const CelestialOrrery = dynamic(
  () =>
    import("@/components/canvas/celestial-orrery").then(
      (m) => m.CelestialOrrery,
    ),
  { ssr: false },
);

export default function OrreryPage() {
  const scan = useFlow((s) => s.scan);
  const confirmDyad = useFlow((s) => s.confirmDyad);

  const dyad = useMemo(
    () => detectedDyad(scan.intensities),
    [scan.intensities],
  );

  const topEntry = Object.entries(scan.intensities).sort(
    (a, b) => b[1] - a[1],
  )[0];
  const strongest = topEntry[0] as PlutchikEmotion;

  return (
    <CanvasShell
      title="Celestial Orrery"
      childName={scan.childName}
      strongest={strongest}
      strongestValue={topEntry[1]}
      dyad={dyad}
      onConfirmDyad={confirmDyad}
    >
      <CelestialOrrery
        intensities={scan.intensities}
        childName={scan.childName}
      />
    </CanvasShell>
  );
}

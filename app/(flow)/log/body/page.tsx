"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { useFlow } from "@/lib/flow/store";
import { REGION_LABELS, type BodyRegion } from "@/lib/body/regions";
import { SensationMatrix } from "@/components/body/sensation-matrix";

const BodyCanvas = dynamic(
  () => import("@/components/body/body-canvas").then((m) => m.BodyCanvas),
  { ssr: false },
);

export default function BodyPage() {
  const router = useRouter();
  const log = useFlow((s) => s.log);
  const addBodyPin = useFlow((s) => s.addBodyPin);
  const [activeRegion, setActiveRegion] = useState<BodyRegion | null>(null);
  const [reticleColor, setReticleColor] = useState("#b9b7d4");
  const [valence, setValence] = useState(0);
  const [intensity, setIntensity] = useState(0.5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const pins = useMemo(() => {
    const base = log.bodyPins.map((p) => ({
      region: p.region as BodyRegion,
      color: "#b9b7d4",
    }));
    if (activeRegion) {
      base.push({ region: activeRegion, color: reticleColor });
    }
    return base;
  }, [log.bodyPins, activeRegion, reticleColor]);

  const handleTapRegion = (r: BodyRegion) => {
    setActiveRegion(r);
    setSelectedTags([]);
  };

  const confirmPin = () => {
    if (!activeRegion) return;
    addBodyPin({
      region: activeRegion,
      position: [0, 0, 0],
      valence,
      intensity,
      tags: selectedTags,
    });
    setActiveRegion(null);
    setSelectedTags([]);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((t) =>
      t.includes(tag) ? t.filter((x) => x !== tag) : [...t, tag],
    );
  };

  return (
    <div
      className="relative flex h-[100dvh] flex-col overflow-hidden"
      style={{ background: "var(--canvas-bg)" }}
    >
      {/* Header */}
      <header className="pointer-events-none relative z-10 flex items-center justify-between px-4 pt-5">
        <button
          onClick={() => router.back()}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/15 text-white"
          aria-label="Back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <p className="font-[family-name:var(--font-fraunces)] text-[15px] text-white">
          Body map
        </p>
        <button
          onClick={() => router.push("/log")}
          disabled={log.bodyPins.length === 0 && !activeRegion}
          className="pointer-events-auto flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full bg-white px-4 text-[12px] font-semibold text-[oklch(0.15_0.02_270)] disabled:opacity-30"
          aria-label="Done"
        >
          <Check className="h-3.5 w-3.5" /> Done
        </button>
      </header>

      {/* Prompt */}
      <p className="relative z-10 px-6 pt-3 text-center text-[12px] leading-snug text-white/65">
        {activeRegion
          ? `Tell us about the ${REGION_LABELS[activeRegion].toLowerCase()}`
          : "Where does Anna feel something? Tap her body."}
      </p>

      {/* 3D body — flex-1 */}
      <div className="relative min-h-0 flex-1">
        <BodyCanvas pins={pins} onTapRegion={handleTapRegion} />
      </div>

      {/* Bottom panel: matrix + tags + confirm */}
      <div
        className="relative z-10 px-4 pb-[calc(env(safe-area-inset-bottom)+16px)] pt-4"
        style={{
          background:
            "linear-gradient(to top, oklch(0.08 0.02 265) 40%, transparent)",
        }}
      >
        {activeRegion ? (
          <>
            <SensationMatrix
              onChange={(v, i, c) => {
                setValence(v);
                setIntensity(i);
                setReticleColor(c);
              }}
              onTagsChange={() => {}}
              selectedTags={selectedTags}
              onToggleTag={toggleTag}
            />
            <button
              onClick={confirmPin}
              className="mt-4 w-full rounded-full bg-primary py-3 text-[14px] font-semibold text-white active:scale-[0.99]"
            >
              Save this spot
            </button>
          </>
        ) : (
          <p className="py-6 text-center text-[12px] text-white/50">
            {log.bodyPins.length > 0
              ? `${log.bodyPins.length} spot${log.bodyPins.length > 1 ? "s" : ""} marked · tap another area or press Done`
              : "Tap anywhere on Anna's body to begin"}
          </p>
        )}
      </div>
    </div>
  );
}

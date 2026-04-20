"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, HelpCircle, Camera } from "lucide-react";
import { useFlow } from "@/lib/flow/store";
import { ANNA_JEALOUSY_SCAN } from "@/lib/mock-scan";

export default function ScanPage() {
  const router = useRouter();
  const setScan = useFlow((s) => s.setScan);

  const onScanComplete = () => {
    setScan(ANNA_JEALOUSY_SCAN);
    router.push("/orrery");
  };

  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden"
      style={{ background: "var(--canvas-bg)" }}
    >
      {/* Floating Header */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5 text-white">
        <button
          onClick={() => router.back()}
          className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="font-[family-name:var(--font-fraunces)] text-[16px] font-semibold">
          Scan Anna&apos;s Wheel
        </h1>
        <button className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10">
          <HelpCircle className="h-5 w-5" />
        </button>
      </header>

      {/* Camera area */}
      <div className="relative flex flex-1 items-center justify-center">
        {/* Radial background */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 35%, oklch(0.24 0.04 270) 0%, oklch(0.16 0.03 270) 50%, oklch(0.08 0.02 270) 100%)`,
          }}
        />

        {/* Sweep ring — rotates around the placeholder */}
        <svg
          className="pointer-events-none absolute h-[340px] w-[340px]"
          viewBox="0 0 340 340"
          fill="none"
        >
          <circle
            cx="170"
            cy="170"
            r="164"
            stroke="url(#sweepGrad)"
            strokeWidth="1.5"
            strokeDasharray="240 800"
            strokeLinecap="round"
            style={{ animation: "sweepRotate 3s linear infinite" }}
          />
          <defs>
            <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0.4" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Camera placeholder frame — 320x320 rounded-rect with dashed border */}
        <div className="relative h-[320px] w-[320px]">
          {/* Asymmetric corner brackets — top-left + bottom-right */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-0 top-0 h-10 w-10 rounded-tl-[28px] border-l-[3px] border-t-[3px] border-white/45" />
            <div className="absolute bottom-0 right-0 h-10 w-10 rounded-br-[28px] border-b-[3px] border-r-[3px] border-white/45" />
          </div>

          {/* Dashed placeholder frame */}
          <div
            className="flex h-full w-full flex-col items-center justify-center rounded-[28px] bg-white/[0.03]"
            style={{
              border: "1.5px dashed oklch(1 0 0 / 0.28)",
              background:
                "radial-gradient(circle at 50% 50%, oklch(1 0 0 / 0.04) 0%, oklch(1 0 0 / 0.01) 70%, transparent 100%)",
            }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
              <Camera className="h-5 w-5 text-white/85" />
            </div>
            <p className="mt-3 px-6 text-center text-[12px] font-medium leading-snug text-white/65">
              Live camera feed
              <br />
              will appear here
            </p>
          </div>
        </div>

        {/* Status pill — breathing glow dot */}
        <div className="absolute bottom-[150px] left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md ring-1 ring-white/15">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: "var(--plutchik-anticipation)",
              boxShadow: "0 0 8px var(--plutchik-anticipation)",
              animation: "breathe 3s ease-in-out infinite",
            }}
          />
          <span className="text-[11px] font-medium text-white/85">
            Awaiting device
          </span>
        </div>
      </div>

      {/* Circle scan button */}
      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <button
          onClick={onScanComplete}
          className="flex h-[72px] w-[72px] items-center justify-center rounded-full transition-transform active:scale-95"
          style={{
            background: "rgba(255,255,255,0.10)",
            border: "2px solid rgba(255,255,255,0.30)",
            boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.08)",
          }}
          aria-label="Scan"
        >
          <Camera className="h-7 w-7 text-white" />
        </button>
      </div>

      <style jsx>{`
        @keyframes sweepRotate {
          from {
            transform-origin: center;
            transform: rotate(0deg);
          }
          to {
            transform-origin: center;
            transform: rotate(360deg);
          }
        }
        @keyframes breathe {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}

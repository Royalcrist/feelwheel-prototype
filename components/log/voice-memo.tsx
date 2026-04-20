"use client";

import { Mic, Square, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export function VoiceMemo({ onSave }: { onSave: (seconds: number) => void }) {
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [bars, setBars] = useState<number[]>(new Array(12).fill(0));
  const [showTranscript, setShowTranscript] = useState(false);
  const raf = useRef<number>(0);
  const start = useRef(0);
  const elapsedRef = useRef(0);

  const stop = useCallback(() => {
    setRecording(false);
    cancelAnimationFrame(raf.current);
    if (elapsedRef.current > 0.3) onSave(elapsedRef.current);
  }, [onSave]);

  useEffect(() => {
    if (!recording) return;
    start.current = performance.now();
    const tick = () => {
      const e = (performance.now() - start.current) / 1000;
      elapsedRef.current = e;
      setElapsed(e);
      setBars(
        Array.from({ length: 12 }, () => Math.max(0.2, Math.random() * 0.9)),
      );
      if (e < 60) {
        raf.current = requestAnimationFrame(tick);
      } else {
        stop();
      }
    };
    raf.current = requestAnimationFrame(tick);
    const tId = setTimeout(() => setShowTranscript(true), 2000);
    return () => {
      cancelAnimationFrame(raf.current);
      clearTimeout(tId);
    };
  }, [recording, stop]);

  const start_ = () => {
    setRecording(true);
    setElapsed(0);
    setShowTranscript(false);
  };
  const discard = () => {
    setRecording(false);
    cancelAnimationFrame(raf.current);
    setElapsed(0);
    setShowTranscript(false);
  };

  if (!recording && elapsed === 0) {
    return (
      <button
        onClick={start_}
        aria-label="Record voice memo"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--primary)_8%,white)] ring-1 ring-primary/20 active:scale-95"
      >
        <Mic className="h-4 w-4 text-primary" />
      </button>
    );
  }

  return (
    <div className="flex w-full items-center gap-3 rounded-2xl bg-surface-tinted px-3 py-2 ring-1 ring-border">
      <button
        onClick={stop}
        aria-label="Stop"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white active:scale-95"
      >
        {recording ? (
          <Square className="h-4 w-4" fill="currentColor" />
        ) : (
          <Mic className="h-4 w-4" />
        )}
      </button>
      <div className="flex flex-1 items-center gap-1">
        {bars.map((h, i) => (
          <div
            key={i}
            className="w-0.5 rounded-full bg-primary transition-all"
            style={{ height: `${8 + h * 22}px` }}
          />
        ))}
      </div>
      <span className="font-[family-name:var(--font-geist-mono)] text-[11px] text-muted-foreground">
        {elapsed.toFixed(1)}s
      </span>
      {!recording && (
        <button
          onClick={discard}
          aria-label="Discard"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-muted"
        >
          <Trash2 className="h-4 w-4 text-muted-foreground" />
        </button>
      )}
      {showTranscript && (
        <span className="text-[11px] text-muted-foreground italic">
          …transcribing…
        </span>
      )}
    </div>
  );
}

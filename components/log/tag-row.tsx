"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

interface TagRowProps {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (tag: string) => void;
  color: string; // quadrant color for selected state
}

export function TagRow({
  label,
  options,
  selected,
  onToggle,
  color,
}: TagRowProps) {
  const [custom, setCustom] = useState<string[]>([]);
  const [showInput, setShowInput] = useState(false);
  const [input, setInput] = useState("");
  const allOptions = [...custom, ...options];

  const submitCustom = () => {
    const v = input.trim();
    if (v && !allOptions.includes(v)) {
      setCustom([v, ...custom]);
      onToggle(v);
    }
    setInput("");
    setShowInput(false);
  };

  return (
    <div>
      <p className="px-5 text-[13px] font-medium text-foreground mb-2">
        {label}
      </p>
      <div className="flex gap-2 overflow-x-auto px-5 pb-1 -mx-0 snap-x scrollbar-none">
        {allOptions.map((tag) => {
          const isSelected = selected.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => onToggle(tag)}
              className="shrink-0 snap-start rounded-full px-4 py-2 text-[13px] font-medium transition-all active:scale-[0.97]"
              style={{
                background: isSelected
                  ? `color-mix(in oklch, ${color} 20%, white)`
                  : "var(--surface-tinted)",
                border: isSelected
                  ? `1.5px solid ${color}`
                  : "1px solid var(--border)",
                color: isSelected ? color : "var(--foreground)",
              }}
            >
              {tag}
            </button>
          );
        })}
        {showInput ? (
          <div className="shrink-0 snap-start flex items-center gap-1 rounded-full bg-white px-3 py-1 ring-1 ring-primary/40">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitCustom();
                if (e.key === "Escape") {
                  setInput("");
                  setShowInput(false);
                }
              }}
              onBlur={submitCustom}
              placeholder="Add…"
              className="w-[90px] bg-transparent text-[13px] outline-none"
            />
          </div>
        ) : (
          <button
            onClick={() => setShowInput(true)}
            className="shrink-0 snap-start flex items-center gap-1 rounded-full border border-dashed border-border px-3 py-2 text-[13px] font-medium text-muted-foreground active:scale-[0.97]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        )}
      </div>
    </div>
  );
}

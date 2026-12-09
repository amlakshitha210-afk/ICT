"use client";

import { useMemo } from "react";

// saturated brand colours that read on both dark and light canvases
const COLORS = ["#00b3a8", "#c94fd0", "#0fb5a8", "#ff9ad5", "#2bd4c5"];

/** Pure-CSS confetti burst — mounts inside a `relative` container. */
export function Confetti({ count = 46 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 1.4,
        dur: 2.2 + Math.random() * 1.8,
        color: COLORS[i % COLORS.length],
        round: Math.random() > 0.55,
        size: 7 + Math.random() * 7,
        drift: (Math.random() - 0.5) * 140,
      })),
    [count]
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size + 6,
            borderRadius: p.round ? "999px" : "3px",
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            ["--drift" as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

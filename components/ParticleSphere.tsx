"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";

/** per-theme particle palettes: 68% teal, 22% neutral, 10% pink */
const PALETTES = {
  dark: [[203, 255, 252], [255, 255, 255], [250, 209, 255]],
  light: [[0, 150, 140], [10, 77, 71], [219, 122, 235]],
} as const;
const HALO = {
  dark: "rgba(203,255,252,0.07)",
  light: "rgba(11,125,113,0.12)",
} as const;

/**
 * The Auros signature visual — a slowly rotating 3D particle sphere.
 * Teal-cyan and white dots with lavender-pink particles glowing at the
 * edges, projected from a fibonacci-distributed sphere. Pure canvas,
 * pauses automatically when the tab is hidden, and renders a single
 * static frame when the user prefers reduced motion.
 */
export function ParticleSphere({
  size = 520,
  className = "",
  speed = 1,
}: {
  size?: number;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const got = canvas.getContext("2d");
    if (!got) return;
    const ctx = got;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const N = 850;
    const golden = Math.PI * (3 - Math.sqrt(5));

    // fibonacci sphere points with a per-dot colour + base size
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      const roll = Math.random();
      const pal = PALETTES[theme];
      return {
        x: Math.cos(th) * r,
        y,
        z: Math.sin(th) * r,
        // 68% cyan, 22% white, 10% lavender-pink (edge bioluminescence)
        c:
          roll < 0.68
            ? pal[0]
            : roll < 0.9
              ? pal[1]
              : pal[2],
        s: 0.8 + Math.random() * 1.1,
      };
    });

    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.36;
    const F = 2.4; // perspective focal length

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = reduce ? 2.2 : 0;

    function draw() {
      const rotY = t * 0.0045 * speed;
      const rotX = 0.42 + Math.sin(t * 0.0016) * 0.12; // gentle tilt wobble

      const sy = Math.sin(rotY);
      const cyr = Math.cos(rotY);
      const sx = Math.sin(rotX);
      const cxr = Math.cos(rotX);

      ctx.clearRect(0, 0, size, size);

      // back hemisphere first (dim), then front — painter's order by depth
      for (const pass of [false, true]) {
        for (const p of pts) {
          // rotate around Y
          const x1 = p.x * cyr + p.z * sy;
          const z1 = -p.x * sy + p.z * cyr;
          // tilt around X
          const y2 = p.y * cxr - z1 * sx;
          const z2 = p.y * sx + z1 * cxr;

          const front = z2 < 0; // negative z faces the viewer
          if (front !== pass) continue;

          const s = F / (F + z2); // perspective scale
          const px = cx + x1 * R * s;
          const py = cy + y2 * R * s;

          const depth = Math.min(1, Math.max(0, (s - 0.68) / 0.75)); // 0 far → 1 near
          const alpha = (front ? 0.22 + depth * 0.78 : 0.1 + depth * 0.12) * 0.9;
          const rad = p.s * (front ? 0.9 + depth * 1.1 : 0.7);

          const [r, g, b] = p.c;
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // faint equator halo — the "data orb" ring
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.06, R * 0.34, -0.42 + Math.sin(t * 0.0016) * 0.1, 0, Math.PI * 2);
      ctx.strokeStyle = HALO[theme];
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function loop() {
      t += 1;
      draw();
      raf = requestAnimationFrame(loop);
    }

    if (reduce) {
      draw(); // single static frame
    } else {
      loop();
    }

    return () => cancelAnimationFrame(raf);
  }, [size, speed, theme]);

  return (
    <canvas
      ref={ref}
      className={className}
      style={{ width: size, height: size }}
      aria-hidden
    />
  );
}

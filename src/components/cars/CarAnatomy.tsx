"use client";

import { useState } from "react";
import { PARTS } from "@/lib/cars";

/**
 * A top-down F1 car drawn in SVG. Each part is a clickable shape:
 * hover to highlight it, click to read what it does and what changed in 2026.
 */
export function CarAnatomy() {
  const [active, setActive] = useState("power-unit");
  const [hover, setHover] = useState<string | null>(null);
  const part = PARTS.find((p) => p.id === active)!;

  // Props shared by every clickable shape
  const shape = (id: string) => ({
    onClick: () => setActive(id),
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover(null),
    className: "cursor-pointer transition-all duration-200",
    fill: active === id ? "var(--color-rosso)" : hover === id ? "#3a3a4a" : "#22222c",
    stroke: active === id ? "#ff4d6d" : "#3d3d4d",
    strokeWidth: 2,
    role: "button" as const,
    "aria-label": PARTS.find((p) => p.id === id)?.name,
  });

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
      {/* The car */}
      <div className="relative mx-auto w-full max-w-[340px]">
        <svg viewBox="0 0 320 700" className="w-full" aria-label="Top view of a Formula 1 car">
          {/* Front wing */}
          <path d="M20 40 h280 l-10 34 h-260 z" {...shape("front-wing")} />
          {/* Nose */}
          <path d="M145 74 h30 l12 150 h-54 z" fill="#1a1a22" stroke="#3d3d4d" strokeWidth={2} />
          {/* Front tyres */}
          <rect x="36" y="110" width="52" height="96" rx="10" {...shape("tyres")} />
          <rect x="232" y="110" width="52" height="96" rx="10" {...shape("tyres")} />
          {/* Front suspension arms */}
          <path d="M88 150 L133 175 M88 170 L133 195 M232 150 L187 175 M232 170 L187 195" stroke="#3d3d4d" strokeWidth={3} />
          {/* Floor (drawn first so the body sits on top) */}
          <path d="M70 270 Q60 420 92 560 L228 560 Q260 420 250 270 Z" {...shape("floor")} />
          {/* Sidepods */}
          <path d="M92 300 Q74 340 86 450 L130 450 L130 300 Z" {...shape("sidepods")} />
          <path d="M228 300 Q246 340 234 450 L190 450 L190 300 Z" {...shape("sidepods")} />
          {/* Main body / chassis */}
          <path d="M133 224 h54 l12 80 v160 l-14 90 h-50 l-14 -90 v-160 z" fill="#18181f" stroke="#3d3d4d" strokeWidth={2} />
          {/* Cockpit + halo */}
          <ellipse cx="160" cy="292" rx="24" ry="40" {...shape("halo")} />
          <path d="M160 248 L160 270" stroke={active === "halo" ? "#fff" : "#55556a"} strokeWidth={4} pointerEvents="none" />
          {/* Power unit */}
          <rect x="138" y="350" width="44" height="120" rx="8" {...shape("power-unit")} />
          {/* Rear tyres */}
          <rect x="28" y="500" width="62" height="110" rx="12" {...shape("tyres")} />
          <rect x="230" y="500" width="62" height="110" rx="12" {...shape("tyres")} />
          {/* Rear wing */}
          <path d="M70 620 h180 v40 h-180 z" {...shape("rear-wing")} />
          <path d="M80 632 h160" stroke={active === "rear-wing" ? "#fff" : "#55556a"} strokeWidth={2} pointerEvents="none" />
          <path d="M80 646 h160" stroke={active === "rear-wing" ? "#fff" : "#55556a"} strokeWidth={2} pointerEvents="none" />
        </svg>
        <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.15em] text-ash">
          Tap a part of the car
        </p>
      </div>

      {/* Info panel */}
      <div>
        <div className="flex flex-wrap gap-2">
          {PARTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`-skew-x-12 border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
                active === p.id ? "border-rosso bg-rosso text-white" : "border-white/15 text-ash hover:border-white/40 hover:text-chalk"
              }`}
            >
              <span className="inline-block skew-x-12">{p.name}</span>
            </button>
          ))}
        </div>

        <div key={part.id} className="carbon-weave mt-6 rounded-sm border border-white/5 p-7">
          <p className="eyebrow">Car anatomy</p>
          <h3 className="mt-3 text-4xl font-black uppercase italic">{part.name}</h3>
          <p className="mt-4 text-lg leading-relaxed text-chalk/90">{part.what}</p>
          <div className="mt-6 border-l-2 border-rosso bg-rosso/5 p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-rosso">New for 2026</p>
            <p className="mt-2 leading-relaxed text-ash">{part.change2026}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import type { Race } from "@/lib/types";

function startOf(race: Race) {
  return new Date(`${race.date}T${race.time ?? "14:00:00Z"}`).getTime();
}

/**
 * Picks the next upcoming race in the browser (so "now" is the visitor's
 * real clock) and runs a live countdown to lights out.
 */
export function NextRace({ races }: { races: Race[] }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0); // first tick after mount (avoids hydration mismatch)
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  if (now === null) return <NextRaceSkeleton />;

  const next = races.find((r) => startOf(r) > now);

  if (!next) {
    return (
      <div className="carbon-weave rounded-sm border border-white/5 p-6">
        <p className="eyebrow">Next race</p>
        <p className="mt-4 text-2xl font-bold">Season complete</p>
        <p className="mt-1 text-ash">The next calendar hasn&apos;t been published yet. Check back soon.</p>
      </div>
    );
  }

  const diff = Math.max(0, startOf(next) - now);
  const parts = [
    ["Days", Math.floor(diff / 86_400_000)],
    ["Hrs", Math.floor(diff / 3_600_000) % 24],
    ["Min", Math.floor(diff / 60_000) % 60],
    ["Sec", Math.floor(diff / 1000) % 60],
  ] as const;

  const local = new Date(startOf(next)).toLocaleString(undefined, {
    weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  });

  return (
    <div className="carbon-weave relative overflow-hidden rounded-sm border border-white/5 p-6">
      <div className="absolute inset-y-0 left-0 w-1 bg-rosso" />
      <p className="eyebrow">
        Next race · Round {next.round} · {next.season}
      </p>
      <h3 className="mt-3 text-2xl font-black uppercase italic leading-tight md:text-3xl">
        {next.raceName}
      </h3>
      <p className="mt-1 text-ash">
        {next.Circuit.circuitName} · {next.Circuit.Location.locality}, {next.Circuit.Location.country}
      </p>

      <div className="mt-6 grid grid-cols-4 gap-2">
        {parts.map(([label, value]) => (
          <div key={label} className="rounded-sm bg-carbon-950/70 px-2 py-3 text-center">
            <div className="font-mono text-3xl font-semibold tabular-nums md:text-4xl">
              {String(value).padStart(2, "0")}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ash">{label}</div>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-xs text-ash">Lights out: {local} (your time)</p>
    </div>
  );
}

export function NextRaceSkeleton() {
  return <div className="h-[260px] animate-pulse rounded-sm border border-white/5 bg-carbon-900" />;
}
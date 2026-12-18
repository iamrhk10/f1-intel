import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getRaceResults } from "@/lib/f1";
import { teamColor } from "@/lib/teams";

export const metadata = { title: "Race result" };

/** The API marks classified finishers as "Finished", "+1 Lap" or "Lapped". */
function finished(status: string) {
  return status === "Finished" || status === "Lapped" || status.startsWith("+");
}

// The round number comes from the URL, which is only known when someone visits,
// so the page shell shows instantly and the result streams in.
export default function RacePage({ params }: { params: Promise<{ round: string }> }) {
  return (
    <Suspense fallback={<div className="mx-auto mt-16 h-[600px] max-w-7xl animate-pulse rounded-sm bg-carbon-900" />}>
      <RaceDetail params={params} />
    </Suspense>
  );
}

async function RaceDetail({ params }: { params: Promise<{ round: string }> }) {
  const { round } = await params;
  if (!/^\d+$/.test(round)) notFound();

  const res = await getRaceResults(round);
  if (!res.ok) {
    return (
      <p className="mx-auto mt-16 max-w-7xl rounded-sm border border-amber/30 bg-amber/5 p-5 text-sm text-amber">
        Couldn&apos;t load this result right now. Try refreshing in a minute.
      </p>
    );
  }
  const race = res.data;
  if (!race) notFound();

  const results = race.Results;
  const podium = results.slice(0, 3);
  const n = Number(round);
  const date = new Date(`${race.date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

  // Biggest climber: most places gained from the grid (ignoring pit-lane starts)
  const climber = results
    .filter((r) => Number(r.grid) > 0 && finished(r.status))
    .map((r) => ({ r, gained: Number(r.grid) - Number(r.position) }))
    .sort((a, b) => b.gained - a.gained)[0];

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="track-grid absolute inset-0" />
        <div
          className="absolute -right-40 top-0 h-full w-[50%] -skew-x-[18deg] opacity-30"
          style={{ background: `linear-gradient(to left, ${teamColor(podium[0]?.Constructor.constructorId)}, transparent)` }}
        />
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-14">
          <Link href="/races" className="block w-fit font-mono text-xs uppercase tracking-[0.15em] text-ash hover:text-chalk">
            ← All races
          </Link>
          <p className="eyebrow mt-8">Round {race.round} · {race.season}</p>
          <h1 className="mt-3 text-5xl font-black uppercase italic leading-[0.9] md:text-7xl">{race.raceName}</h1>
          <p className="mt-4 text-ash">
            {race.Circuit.circuitName} · {race.Circuit.Location.locality}, {race.Circuit.Location.country} · {date}
          </p>
        </div>
      </section>

      {/* Podium + highlights */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pt-12 md:grid-cols-4">
        {podium.map((r) => (
          <div key={r.Driver.driverId} className="carbon-weave relative overflow-hidden rounded-sm border border-white/5 p-5">
            <span className="absolute inset-x-0 top-0 h-1" style={{ background: teamColor(r.Constructor.constructorId) }} />
            <p className={`text-4xl font-black italic ${r.position === "1" ? "text-amber" : "text-chalk"}`}>P{r.position}</p>
            <p className="mt-3 text-lg font-bold">{r.Driver.givenName} {r.Driver.familyName}</p>
            <p className="font-mono text-xs text-ash">{r.Constructor.name} · {r.Time?.time ?? r.status}</p>
          </div>
        ))}
        {climber && climber.gained > 0 && (
          <div className="relative overflow-hidden rounded-sm border border-rosso/40 bg-rosso/10 p-5">
            <p className="eyebrow text-chalk/80">Biggest climber</p>
            <p className="mt-3 text-4xl font-black italic text-rosso">+{climber.gained}</p>
            <p className="mt-1 text-lg font-bold">{climber.r.Driver.familyName}</p>
            <p className="font-mono text-xs text-ash">P{climber.r.grid} → P{climber.r.position}</p>
          </div>
        )}
      </section>

      {/* Full classification */}
      <section className="mx-auto max-w-7xl px-5 pt-14">
        <h2 className="text-3xl font-black uppercase italic">Full result</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left font-mono text-[11px] uppercase tracking-[0.15em] text-ash">
                <th className="py-3 pr-3">Pos</th>
                <th className="py-3 pr-3">Driver</th>
                <th className="py-3 pr-3">Team</th>
                <th className="py-3 pr-3 text-right">Grid</th>
                <th className="py-3 pr-3 text-right">+/−</th>
                <th className="py-3 pr-3 text-right">Time / status</th>
                <th className="py-3 text-right">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {results.map((r) => {
                const ok = finished(r.status);
                const grid = Number(r.grid);
                const diff = grid > 0 ? grid - Number(r.position) : null;
                return (
                  <tr key={r.Driver.driverId} className={`hover:bg-white/[0.02] ${ok ? "" : "text-ash"}`}>
                    <td className="py-2.5 pr-3 font-mono font-semibold">{ok ? r.position : "DNF"}</td>
                    <td className="py-2.5 pr-3">
                      <span className="mr-2 inline-block h-3.5 w-1 align-middle" style={{ background: teamColor(r.Constructor.constructorId) }} />
                      <span className="font-semibold">{r.Driver.givenName} {r.Driver.familyName}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-ash">{r.Constructor.name}</td>
                    <td className="py-2.5 pr-3 text-right font-mono">{grid > 0 ? grid : "Pit"}</td>
                    <td className={`py-2.5 pr-3 text-right font-mono ${diff && diff > 0 ? "text-emerald-400" : diff && diff < 0 ? "text-rosso" : "text-ash"}`}>
                      {!ok || diff === null ? "–" : diff > 0 ? `▲${diff}` : diff < 0 ? `▼${-diff}` : "="}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono text-ash">{r.Time?.time ?? r.status}</td>
                    <td className="py-2.5 text-right font-mono tabular-nums">{r.points}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Previous / next round */}
      <nav className="mx-auto flex max-w-7xl justify-between px-5 pt-12 font-semibold uppercase tracking-wide">
        {n > 1 ? (
          <Link href={`/races/${n - 1}`} className="text-ash hover:text-chalk">← Round {n - 1}</Link>
        ) : <span />}
        <Link href={`/races/${n + 1}`} className="text-ash hover:text-chalk">Round {n + 1} →</Link>
      </nav>
    </>
  );
}

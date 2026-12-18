import { getTeamSeasonResults, getTeamStats } from "@/lib/f1";
import { teamColor } from "@/lib/teams";

// Live sections for any team page. `team` is the API's constructorId, e.g. "ferrari".

/** The API marks classified finishers as "Finished", "+1 Lap" or "Lapped". */
function finished(status: string) {
  return status === "Finished" || status === "Lapped" || status.startsWith("+");
}

/* ── Big live numbers in the hero ───────────────────────────── */
export async function TeamStats({ team }: { team: string }) {
  const res = await getTeamStats(team);
  const s = res.ok ? res.data : null;
  const items = [
    { label: "Grands Prix", value: s?.races },
    { label: "Wins", value: s?.wins },
    { label: "Pole positions", value: s?.poles },
    { label: "Drivers' titles", value: s?.driverTitles },
    { label: "Constructors' titles", value: s?.constructorTitles },
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((it) => (
        <div key={it.label}>
          <dd className="text-4xl font-black italic tabular-nums md:text-5xl">
            {it.value ?? "—"}
          </dd>
          <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-chalk/70">
            {it.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

export function TeamStatsSkeleton() {
  return <div className="h-20 animate-pulse rounded-sm bg-white/5" />;
}

/* ── This season, race by race ──────────────────────────────── */
export async function TeamSeason({ team }: { team: string }) {
  const res = await getTeamSeasonResults(team);
  const color = teamColor(team);
  if (!res.ok) {
    return (
      <p className="rounded-sm border border-amber/30 bg-amber/5 p-5 text-sm text-amber">
        Couldn&apos;t load this season&apos;s results right now. Try refreshing in a minute.
      </p>
    );
  }
  const races = res.data;
  if (races.length === 0) return <p className="text-ash">No races yet this season.</p>;

  // Team points per race, and the running total for each driver
  const perRace = races.map((r) => ({
    round: r.round,
    name: r.raceName.replace(" Grand Prix", ""),
    points: r.Results.reduce((sum, x) => sum + Number(x.points), 0),
    results: r.Results,
  }));
  const maxPts = Math.max(...perRace.map((r) => r.points), 1);
  const totals = new Map<string, { name: string; points: number; best: number }>();
  for (const r of races) {
    for (const x of r.Results) {
      const t = totals.get(x.Driver.driverId) ?? { name: `${x.Driver.givenName} ${x.Driver.familyName}`, points: 0, best: 99 };
      t.points += Number(x.points);
      t.best = Math.min(t.best, Number(x.position));
      totals.set(x.Driver.driverId, t);
    }
  }
  const teamTotal = perRace.reduce((s, r) => s + r.points, 0);

  return (
    <div className="space-y-10">
      {/* Teammate battle */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="carbon-weave rounded-sm border border-white/5 p-6">
          <p className="eyebrow">Team points</p>
          <p className="mt-3 text-5xl font-black italic tabular-nums" style={{ color }}>{teamTotal}</p>
          <p className="mt-1 text-sm text-ash">{races[0].season} season · {races.length} races</p>
        </div>
        {[...totals.values()].map((d) => (
          <div key={d.name} className="carbon-weave rounded-sm border border-white/5 p-6">
            <p className="eyebrow">Driver</p>
            <p className="mt-3 text-2xl font-black uppercase italic">{d.name}</p>
            <p className="mt-2 font-mono text-sm text-ash">
              <span className="text-chalk">{d.points}</span> pts · best finish P{d.best}
            </p>
            <div className="mt-3 h-1.5 bg-white/5">
              <div className="h-full" style={{ width: `${(d.points / Math.max(teamTotal, 1)) * 100}%`, background: color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Points per race bar chart */}
      <div>
        <p className="eyebrow">Points scored, race by race</p>
        <div className="mt-6 flex h-56 items-end gap-1.5 overflow-x-auto pb-2">
          {perRace.map((r) => (
            <div key={r.round} className="group flex h-full min-w-7 flex-1 flex-col items-center justify-end">
              <span className="mb-1 font-mono text-[10px] text-ash opacity-0 transition group-hover:opacity-100">
                {r.points}
              </span>
              <div className="flex w-full flex-1 items-end">
              <div
                className="w-full -skew-x-6 transition group-hover:brightness-125"
                style={{ height: `${Math.max((r.points / maxPts) * 100, 2)}%`, background: `linear-gradient(to top, ${color}99, ${color})` }}
                title={`R${r.round} ${r.name}: ${r.points} pts`}
              />
              </div>
              <span className="mt-2 font-mono text-[10px] text-ash">{r.round}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Results table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left font-mono text-[11px] uppercase tracking-[0.15em] text-ash">
              <th className="py-3 pr-4">Rd</th>
              <th className="py-3 pr-4">Grand Prix</th>
              {[...totals.values()].map((d) => (
                <th key={d.name} className="py-3 pr-4">{d.name.split(" ").at(-1)}</th>
              ))}
              <th className="py-3 text-right">Pts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {perRace.map((r) => (
              <tr key={r.round} className="hover:bg-white/[0.02]">
                <td className="py-2.5 pr-4 font-mono text-ash">{r.round}</td>
                <td className="py-2.5 pr-4 font-semibold">{r.name}</td>
                {[...totals.keys()].map((id) => {
                  const x = r.results.find((y) => y.Driver.driverId === id);
                  const pos = x ? Number(x.position) : null;
                  return (
                    <td key={id} className={`py-2.5 pr-4 font-mono ${pos === 1 ? "text-amber" : pos && pos <= 3 ? "text-chalk" : "text-ash"}`}>
                      {x ? (finished(x.status) ? `P${x.position}` : "DNF") : "–"}
                    </td>
                  );
                })}
                <td className="py-2.5 text-right font-mono tabular-nums">{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

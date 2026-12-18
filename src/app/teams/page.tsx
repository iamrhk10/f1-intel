import Link from "next/link";
import { Suspense } from "react";
import { getConstructorStandings, getDriverStandings } from "@/lib/f1";
import { teamColor } from "@/lib/teams";
import type { DriverStanding } from "@/lib/types";

export const metadata = {
  title: "Teams & Drivers",
  description: "Every Formula 1 team and driver this season, with points, wins and standings.",
};

export default function TeamsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="track-grid absolute inset-0" />
        <div className="absolute -right-40 top-0 h-full w-[50%] -skew-x-[18deg] bg-gradient-to-l from-rosso/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-20">
          <p className="eyebrow">The grid</p>
          <h1 className="mt-4 text-6xl font-black uppercase italic leading-[0.9] md:text-8xl">
            Teams &amp; <span className="text-rosso">drivers</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ash">
            Every team on the grid, ranked by this season&apos;s points. Click a team for its full season.
          </p>
        </div>
      </section>

      <Suspense fallback={<GridSkeleton />}>
        <TeamsAndDrivers />
      </Suspense>
    </>
  );
}

async function TeamsAndDrivers() {
  const [teamsRes, driversRes] = await Promise.all([getConstructorStandings(), getDriverStandings()]);

  if (!teamsRes.ok) {
    return (
      <p className="mx-auto mt-12 max-w-7xl rounded-sm border border-amber/30 bg-amber/5 p-5 text-sm text-amber">
        Couldn&apos;t load the teams right now. Try refreshing in a minute.
      </p>
    );
  }

  const drivers = driversRes.ok ? driversRes.data.entries : [];
  // Group drivers by the team they drive for now (their last team this season)
  const byTeam = new Map<string, DriverStanding[]>();
  for (const d of drivers) {
    const id = d.Constructors.at(-1)?.constructorId;
    if (!id) continue;
    byTeam.set(id, [...(byTeam.get(id) ?? []), d]);
  }
  const leader = Number(teamsRes.data.entries[0]?.points) || 1;

  return (
    <>
      {/* Team cards */}
      <section className="mx-auto max-w-7xl px-5 pt-12">
        <div className="grid gap-4 md:grid-cols-2">
          {teamsRes.data.entries.map((t) => {
            const id = t.Constructor.constructorId;
            const color = teamColor(id);
            const lineup = byTeam.get(id) ?? [];
            return (
              <Link
                key={id}
                href={`/teams/${id}`}
                className="carbon-weave group relative overflow-hidden rounded-sm border border-white/5 p-6 transition hover:border-white/25"
              >
                <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: color }} />
                <span
                  className="pointer-events-none absolute -right-16 top-0 h-full w-1/2 -skew-x-[18deg] opacity-15 transition group-hover:opacity-25"
                  style={{ background: `linear-gradient(to left, ${color}, transparent)` }}
                />
                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-ash">
                      P{t.position} · {t.Constructor.nationality}
                    </p>
                    <h2 className="mt-2 text-3xl font-black uppercase italic">{t.Constructor.name}</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black italic tabular-nums">{t.points}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ash">pts · {t.wins} wins</p>
                  </div>
                </div>

                <div className="relative mt-4 h-1.5 -skew-x-12 bg-white/5">
                  <div className="h-full" style={{ width: `${(Number(t.points) / leader) * 100}%`, background: color }} />
                </div>

                <div className="relative mt-5 grid grid-cols-2 gap-3">
                  {lineup.slice(0, 2).map((d) => (
                    <div key={d.Driver.driverId} className="rounded-sm bg-carbon-950/60 p-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-2xl font-black italic" style={{ color }}>
                          {d.Driver.permanentNumber ?? "–"}
                        </span>
                        <span className="font-mono text-xs text-ash">P{d.position}</span>
                      </div>
                      <p className="mt-1 truncate font-semibold">
                        {d.Driver.givenName} <span className="uppercase">{d.Driver.familyName}</span>
                      </p>
                      <p className="font-mono text-xs text-ash">{d.points} pts</p>
                    </div>
                  ))}
                </div>
                <span className="relative mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-ash transition group-hover:translate-x-1 group-hover:text-chalk">
                  Team season →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Full drivers' table */}
      {drivers.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-20">
          <p className="eyebrow">{driversRes.ok ? `${driversRes.data.season} · after round ${driversRes.data.round}` : ""}</p>
          <h2 className="mt-3 text-4xl font-black uppercase italic">Drivers&apos; standings</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left font-mono text-[11px] uppercase tracking-[0.15em] text-ash">
                  <th className="py-3 pr-3">Pos</th>
                  <th className="py-3 pr-3">No.</th>
                  <th className="py-3 pr-3">Driver</th>
                  <th className="py-3 pr-3">Nationality</th>
                  <th className="py-3 pr-3">Team</th>
                  <th className="py-3 pr-3 text-right">Wins</th>
                  <th className="py-3 text-right">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {drivers.map((d) => {
                  const team = d.Constructors.at(-1);
                  return (
                    <tr key={d.Driver.driverId} className="hover:bg-white/[0.02]">
                      <td className="py-2.5 pr-3 font-mono font-semibold">{d.position}</td>
                      <td className="py-2.5 pr-3 font-mono text-ash">{d.Driver.permanentNumber ?? "–"}</td>
                      <td className="py-2.5 pr-3">
                        <span className="mr-2 inline-block h-3.5 w-1 align-middle" style={{ background: teamColor(team?.constructorId) }} />
                        <span className="font-semibold">{d.Driver.givenName} {d.Driver.familyName}</span>
                      </td>
                      <td className="py-2.5 pr-3 text-ash">{d.Driver.nationality}</td>
                      <td className="py-2.5 pr-3">
                        {team && (
                          <Link href={`/teams/${team.constructorId}`} className="text-ash hover:text-chalk">
                            {team.name}
                          </Link>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono">{d.wins}</td>
                      <td className="py-2.5 text-right font-mono font-semibold tabular-nums">{d.points}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}

function GridSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl gap-4 px-5 pt-12 md:grid-cols-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-60 animate-pulse rounded-sm border border-white/5 bg-carbon-900" />
      ))}
    </div>
  );
}

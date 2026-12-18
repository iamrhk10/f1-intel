import {
    getConstructorStandings,
    getDriverStandings,
    getLastRace,
    getSeasonCalendar,
  } from "@/lib/f1";
  import { teamColor } from "@/lib/teams";
  import { NextRace } from "@/components/NextRace";
  
  function DataError({ what }: { what: string }) {
    return (
      <div className="rounded-sm border border-amber/30 bg-amber/5 p-5 text-sm text-amber">
        Couldn&apos;t load {what} right now. The data source may be busy, so try refreshing in a minute.
      </div>
    );
  }
  
  /* ── Next race (this season + next season's calendar) ───────── */
  export async function NextRaceSection() {
    const current = await getSeasonCalendar("current");
    if (!current.ok) return <DataError what="the race calendar" />;
    const season = Number(current.data[0]?.season ?? new Date().getFullYear());
    const following = await getSeasonCalendar(String(season + 1));
    const races = [...current.data, ...(following.ok ? following.data : [])];
    return <NextRace races={races} />;
  }
  
  /* ── Last race podium ───────────────────────────────────────── */
  export async function LastRaceSection() {
    const res = await getLastRace();
    if (!res.ok) return <DataError what="the latest result" />;
    const race = res.data;
    if (!race) return null;
  
    const podium = race.Results.slice(0, 3);
    const order = [podium[1], podium[0], podium[2]].filter(Boolean); // P2, P1, P3
    const heights = ["h-24", "h-32", "h-16"];
  
    return (
      <div className="carbon-weave rounded-sm border border-white/5 p-6">
        <p className="eyebrow">Latest result · Round {race.round}</p>
        <h3 className="mt-3 text-2xl font-black uppercase italic leading-tight md:text-3xl">{race.raceName}</h3>
        <p className="mt-1 text-ash">
          {new Date(race.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
  
        <div className="mt-6 grid grid-cols-3 items-end gap-3">
          {order.map((r, i) => (
            <div key={r.Driver.driverId} className="flex flex-col items-center text-center">
              <span className="font-mono text-xs text-ash">{r.Constructor.name}</span>
              <span className="mt-1 text-lg font-bold leading-tight">{r.Driver.familyName}</span>
              <div
                className={`mt-3 flex w-full items-start justify-center pt-2 ${heights[i]}`}
                style={{
                  background: `linear-gradient(180deg, ${teamColor(r.Constructor.constructorId)}cc, ${teamColor(r.Constructor.constructorId)}22)`,
                }}
              >
                <span className="text-3xl font-black italic text-white drop-shadow">P{r.position}</span>
              </div>
            </div>
          ))}
        </div>
  
        <ol className="mt-5 space-y-1.5 border-t border-white/5 pt-4">
          {race.Results.slice(3, 10).map((r) => (
            <li key={r.Driver.driverId} className="flex items-center gap-3 text-sm">
              <span className="w-6 font-mono text-ash">{r.position}</span>
              <span className="h-3.5 w-1" style={{ background: teamColor(r.Constructor.constructorId) }} />
              <span className="flex-1 font-semibold">{r.Driver.givenName} {r.Driver.familyName}</span>
              <span className="font-mono text-xs text-ash">{r.Time?.time ?? r.status}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  
  /* ── Driver standings ───────────────────────────────────────── */
  export async function DriverStandingsSection() {
    const res = await getDriverStandings();
    if (!res.ok) return <DataError what="driver standings" />;
    const { entries, season, round } = res.data;
    if (entries.length === 0) return <p className="text-ash">No standings yet this season.</p>;
    const leader = Number(entries[0].points) || 1;
  
    return (
      <div>
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">Drivers&apos; championship</p>
          <span className="font-mono text-xs text-ash">{season} · after R{round}</span>
        </div>
        <ol className="mt-4 divide-y divide-white/5 border-y border-white/5">
          {entries.slice(0, 10).map((s) => {
            const team = s.Constructors.at(-1);
            const color = teamColor(team?.constructorId);
            const pct = (Number(s.points) / leader) * 100;
            return (
              <li key={s.Driver.driverId} className="flex items-center gap-4 py-3">
                <span className="w-7 font-mono text-lg font-semibold text-ash">{s.position}</span>
                <span className="h-8 w-1 -skew-x-12" style={{ background: color }} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">
                    <span className="text-ash">{s.Driver.givenName} </span>
                    <span className="uppercase">{s.Driver.familyName}</span>
                  </p>
                  <div className="mt-1.5 h-1 w-full bg-white/5">
                    <div className="h-full" style={{ width: `${pct}%`, background: color }} />
                  </div>
                </div>
                <span className="hidden w-28 truncate text-right text-sm text-ash sm:block">{team?.name}</span>
                <span className="w-14 text-right font-mono text-lg font-semibold tabular-nums">{s.points}</span>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
  
  /* ── Constructor standings ──────────────────────────────────── */
  export async function ConstructorStandingsSection() {
    const res = await getConstructorStandings();
    if (!res.ok) return <DataError what="constructor standings" />;
    const { entries } = res.data;
    if (entries.length === 0) return <p className="text-ash">No standings yet this season.</p>;
    const leader = Number(entries[0].points) || 1;
  
    return (
      <div>
        <p className="eyebrow">Constructors&apos; championship</p>
        <ul className="mt-4 space-y-3">
          {entries.map((s) => {
            const color = teamColor(s.Constructor.constructorId);
            return (
              <li key={s.Constructor.constructorId}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-semibold">
                    <span className="mr-2 font-mono text-ash">{s.position}</span>
                    {s.Constructor.name}
                  </span>
                  <span className="font-mono tabular-nums">{s.points}</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full -skew-x-12 bg-white/5">
                  <div className="h-full" style={{ width: `${(Number(s.points) / leader) * 100}%`, background: color }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
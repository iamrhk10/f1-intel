import Link from "next/link";
import { Suspense } from "react";
import { getSeasonCalendar, getSeasonWinners } from "@/lib/f1";
import { teamColor } from "@/lib/teams";

export const metadata = {
  title: "Races",
  description: "The full Formula 1 calendar for this season, with the winner of every round.",
};

export default function RacesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="track-grid absolute inset-0" />
        <div className="absolute -right-40 top-0 h-full w-[50%] -skew-x-[18deg] bg-gradient-to-l from-rosso/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-20">
          <p className="eyebrow">Season calendar</p>
          <h1 className="mt-4 text-6xl font-black uppercase italic leading-[0.9] md:text-8xl">Races</h1>
          <p className="mt-5 max-w-xl text-lg text-ash">
            Every round of the season. Finished races show the winner. Click one for the full result.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-12">
        <Suspense fallback={<CalendarSkeleton />}>
          <Calendar />
        </Suspense>
      </section>
    </>
  );
}

async function Calendar() {
  const [calendar, winners] = await Promise.all([getSeasonCalendar(), getSeasonWinners()]);

  if (!calendar.ok) {
    return (
      <p className="rounded-sm border border-amber/30 bg-amber/5 p-5 text-sm text-amber">
        Couldn&apos;t load the calendar right now. Try refreshing in a minute.
      </p>
    );
  }

  const races = calendar.data;
  const winnerByRound = new Map(
    (winners.ok ? winners.data : []).map((r) => [r.round, r.Results[0]]),
  );
  // The next race is the first round that has no result yet
  const nextRound = races.find((r) => !winnerByRound.has(r.round))?.round;
  const done = winnerByRound.size;

  return (
    <>
      {/* Season progress bar */}
      <div className="mb-10">
        <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-[0.15em] text-ash">
          <span>{races[0]?.season} season</span>
          <span>
            <span className="text-chalk">{done}</span> / {races.length} rounds complete
          </span>
        </div>
        <div className="mt-3 h-2 -skew-x-12 bg-white/5">
          <div className="h-full bg-rosso" style={{ width: `${(done / Math.max(races.length, 1)) * 100}%` }} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {races.map((race) => {
          const winner = winnerByRound.get(race.round);
          const isNext = race.round === nextRound;
          const date = new Date(`${race.date}T00:00:00Z`).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            timeZone: "UTC",
          });

          const card = (
            <div
              className={`carbon-weave group relative h-full overflow-hidden rounded-sm border p-5 transition ${
                isNext
                  ? "border-rosso/60"
                  : winner
                    ? "border-white/5 hover:border-white/25"
                    : "border-white/5 opacity-60"
              }`}
            >
              {winner && (
                <span
                  className="absolute inset-y-0 left-0 w-1"
                  style={{ background: teamColor(winner.Constructor.constructorId) }}
                />
              )}
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.15em]">
                <span className="text-ash">Round {race.round}</span>
                {isNext ? (
                  <span className="bg-rosso px-2 py-0.5 text-white">Next</span>
                ) : winner ? (
                  <span className="text-ash">{date}</span>
                ) : (
                  <span className="text-ash">{date}</span>
                )}
              </div>
              <h2 className="mt-3 text-xl font-black uppercase italic leading-tight">
                {race.raceName.replace(" Grand Prix", "")}
                <span className="text-ash"> GP</span>
              </h2>
              <p className="mt-1 text-sm text-ash">
                {race.Circuit.Location.locality}, {race.Circuit.Location.country}
              </p>

              <div className="mt-5 border-t border-white/5 pt-3">
                {winner ? (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">
                      <span className="mr-2 font-mono text-xs text-amber">P1</span>
                      <span className="font-semibold">{winner.Driver.givenName} {winner.Driver.familyName}</span>
                    </span>
                    <span className="font-mono text-xs text-ash transition group-hover:translate-x-1 group-hover:text-chalk">
                      Result →
                    </span>
                  </div>
                ) : (
                  <span className="font-mono text-xs text-ash">{isNext ? `Lights out ${date}` : "Upcoming"}</span>
                )}
              </div>
            </div>
          );

          return winner ? (
            <Link key={race.round} href={`/races/${race.round}`}>
              {card}
            </Link>
          ) : (
            <div key={race.round}>{card}</div>
          );
        })}
      </div>
    </>
  );
}

function CalendarSkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="h-44 animate-pulse rounded-sm border border-white/5 bg-carbon-900" />
      ))}
    </div>
  );
}

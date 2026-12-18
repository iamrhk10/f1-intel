import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TeamSeason, TeamStats, TeamStatsSkeleton } from "@/components/team/TeamSections";
import { getConstructorStandings } from "@/lib/f1";
import { teamColor } from "@/lib/teams";

export const metadata = { title: "Team" };

// The team comes from the URL (/teams/mclaren), so the shell shows at once
// and the team's data streams in.
export default function TeamPage({ params }: { params: Promise<{ team: string }> }) {
  return (
    <Suspense fallback={<div className="mx-auto mt-16 h-[600px] max-w-7xl animate-pulse rounded-sm bg-carbon-900" />}>
      <TeamDetail params={params} />
    </Suspense>
  );
}

async function TeamDetail({ params }: { params: Promise<{ team: string }> }) {
  const { team } = await params;
  if (!/^[a-z_]+$/.test(team)) notFound();

  const standings = await getConstructorStandings();
  const entry = standings.ok
    ? standings.data.entries.find((t) => t.Constructor.constructorId === team)
    : undefined;
  if (standings.ok && !entry) notFound();

  const color = teamColor(team);
  const name = entry?.Constructor.name ?? team;

  return (
    <>
      {/* Header in the team's colour */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="track-grid absolute inset-0" />
        <div
          className="absolute -right-32 top-0 h-full w-[60%] -skew-x-[18deg] opacity-40"
          style={{ background: `linear-gradient(to left, ${color}, transparent)` }}
        />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-14">
          <Link href="/teams" className="block w-fit font-mono text-xs uppercase tracking-[0.15em] text-ash hover:text-chalk">
            ← All teams
          </Link>
          <p className="eyebrow mt-8">{entry?.Constructor.nationality} team</p>
          <h1 className="mt-3 text-6xl font-black uppercase italic leading-[0.9] md:text-8xl">{name}</h1>
          {entry && (
            <p className="mt-5 font-mono text-sm uppercase tracking-[0.15em] text-ash">
              <span style={{ color }}>P{entry.position}</span> in the constructors&apos; championship ·{" "}
              <span className="text-chalk">{entry.points}</span> pts · {entry.wins} wins this season
            </p>
          )}

          {team === "ferrari" && (
            <Link href="/ferrari" className="mt-6 inline-block -skew-x-12 bg-rosso px-5 py-2.5 font-bold uppercase tracking-wide text-white">
              <span className="inline-block skew-x-12">Full Ferrari story →</span>
            </Link>
          )}

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="eyebrow mb-5">All time</p>
            <Suspense fallback={<TeamStatsSkeleton />}>
              <TeamStats team={team} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-16">
        <p className="eyebrow">Live data</p>
        <h2 className="mt-3 text-4xl font-black uppercase italic md:text-5xl">This season</h2>
        <div className="mt-10">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-sm bg-carbon-900" />}>
            <TeamSeason team={team} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

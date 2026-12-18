import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  ConstructorStandingsSection,
  DriverStandingsSection,
  LastRaceSection,
  NextRaceSection,
} from "@/components/home/Sections";
import { NextRaceSkeleton } from "@/components/NextRace";
import { IS_MOCK } from "@/mocks/jolpica";

function Skeleton({ h = "h-80" }: { h?: string }) {
  return <div className={`${h} animate-pulse rounded-sm border border-white/5 bg-carbon-900`} />;
}

const EXPLORE = [
  { href: "/cars", tag: "01", title: "Cars & Tech", body: "Power units, aero, tyres and the 2026 rule reset, explained without the jargon." },
  { href: "/teams", tag: "02", title: "Teams & Drivers", body: "Every team on the grid, their line-ups, and how they stack up this season." },
  { href: "/races", tag: "03", title: "Races", body: "The full calendar, results from every round, and the circuits behind them." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero with photo */}
      <section className="relative overflow-hidden border-b border-white/5">
        {/* Photo: full background on phones, right half on laptops */}
        <div className="absolute inset-0 overflow-hidden lg:left-auto lg:w-[55%]">
          <Image
            src="/images/home-tifosi.jpg"
            alt="Ferrari fans with flags and green smoke at a Grand Prix"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="hero-zoom object-cover object-[center_62%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon-950 via-carbon-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-carbon-950/40" />
        </div>
        {/* On phones, darken the photo so the text stays readable */}
        <div className="absolute inset-0 bg-carbon-950/70 lg:hidden" />
        <div className="speed-streak absolute left-0 top-1/2 h-px w-1/4 bg-gradient-to-r from-transparent via-white/60 to-transparent" />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-5 py-20">
          {IS_MOCK && (
            <span className="mb-6 inline-block w-fit rounded-sm bg-amber px-2 py-1 font-mono text-xs font-semibold uppercase text-black">
              Sample data mode
            </span>
          )}
          <p className="eyebrow">Unofficial Formula 1 intelligence</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black uppercase italic leading-[0.92] tracking-tight md:text-7xl lg:text-8xl">
            Every lap.<br />Every car.<br /><span className="text-rosso">Decoded.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-chalk/80">
            Live standings and results, plain-English breakdowns of how a modern F1 car
            works, and the full story of the oldest team on the grid.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/ferrari" className="-skew-x-12 bg-rosso px-6 py-3 font-bold uppercase tracking-wide text-white transition hover:bg-rosso-dark">
              <span className="inline-block skew-x-12">Inside Ferrari →</span>
            </Link>
            <Link href="/cars" className="-skew-x-12 border border-white/30 bg-carbon-950/40 px-6 py-3 font-bold uppercase tracking-wide backdrop-blur-sm transition hover:border-white/60">
              <span className="inline-block skew-x-12">How F1 cars work</span>
            </Link>
          </div>
        </div>
        <p className="absolute bottom-3 right-4 font-mono text-[10px] text-white/40">Photo: Enrico Miglioranza / Unsplash</p>
      </section>

      {/* Race weekend */}
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Suspense fallback={<NextRaceSkeleton />}>
            <NextRaceSection />
          </Suspense>
          <Suspense fallback={<Skeleton h="h-[420px]" />}>
            <LastRaceSection />
          </Suspense>
        </div>
      </section>

      {/* Championships */}
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-3xl font-black uppercase italic md:text-4xl">The championship</h2>
        <div className="mt-8 grid gap-12 lg:grid-cols-[3fr_2fr]">
          <Suspense fallback={<Skeleton h="h-[560px]" />}>
            <DriverStandingsSection />
          </Suspense>
          <Suspense fallback={<Skeleton h="h-[420px]" />}>
            <ConstructorStandingsSection />
          </Suspense>
        </div>
      </section>

      {/* Explore */}
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-3xl font-black uppercase italic md:text-4xl">Explore</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {EXPLORE.map((card) => (
            <Link key={card.href} href={card.href} className="carbon-weave group relative overflow-hidden rounded-sm border border-white/5 p-6 transition hover:border-white/20">
              <span className="font-mono text-sm text-rosso">{card.tag}</span>
              <h3 className="mt-6 text-2xl font-black uppercase italic">{card.title}</h3>
              <p className="mt-2 text-ash">{card.body}</p>
              <span className="mt-6 inline-block font-semibold uppercase tracking-wide transition group-hover:translate-x-1">Explore →</span>
            </Link>
          ))}
        </div>

        <Link href="/ferrari" className="group relative mt-4 block overflow-hidden rounded-sm bg-gradient-to-r from-rosso-dark via-rosso to-rosso p-8 md:p-12">
          <div className="absolute -right-10 top-0 h-full w-1/3 -skew-x-[18deg] bg-black/15" />
          <div className="absolute right-24 top-0 h-full w-16 -skew-x-[18deg] bg-black/10" />
          <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-white/80">Feature · 04</p>
          <h3 className="relative mt-3 text-4xl font-black uppercase italic md:text-6xl">Scuderia Ferrari</h3>
          <p className="relative mt-3 max-w-xl text-lg text-white/85">
            The only team to race in every season since 1950. Cars, champions, eras, and how the current car stacks up.
          </p>
          <span className="relative mt-6 inline-block font-bold uppercase tracking-wide transition group-hover:translate-x-1">Enter the garage →</span>
        </Link>
      </section>
    </>
  );
}
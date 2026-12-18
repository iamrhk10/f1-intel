import Image from "next/image";
import { Suspense } from "react";
import {
  FerrariSeason,
  FerrariStats,
  FerrariStatsSkeleton,
} from "@/components/ferrari/LiveSections";
import { CARS, CHAMPIONS, ERAS } from "@/lib/ferrari";

export const metadata = {
  title: "Scuderia Ferrari",
  description:
    "The story of Scuderia Ferrari in Formula 1: every era, the iconic cars, every champion, and this season race by race.",
};

export default function FerrariPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/ferrari-hero.jpg"
            alt="A Ferrari Formula 1 car on display"
            fill
            priority
            sizes="100vw"
            className="hero-zoom object-cover object-[center_60%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-rosso-dark/40 to-carbon-950/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_90%,rgba(7,7,10,0.9),transparent_60%)]" />
        </div>

        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32">
          <p className="eyebrow text-chalk/80">Feature · Since 1950</p>
          <h1 className="mt-4 text-6xl font-black uppercase italic leading-[0.88] tracking-tight md:text-8xl lg:text-[9rem]">
            Scuderia
            <br />
            <span className="text-rosso">Ferrari</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/85">
            The only team to race in every Formula 1 season since the championship began.
            Here&apos;s the story, the cars and the numbers.
          </p>
          <div className="mt-10 border-t border-white/15 pt-8">
            <Suspense fallback={<FerrariStatsSkeleton />}>
              <FerrariStats />
            </Suspense>
          </div>
        </div>
        <p className="absolute bottom-3 right-4 font-mono text-[10px] text-white/40">Photo: Unsplash</p>
      </section>

      {/* ── Eras timeline ── */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="eyebrow">Seven decades</p>
        <h2 className="mt-3 text-4xl font-black uppercase italic md:text-5xl">The eras</h2>
        <ol className="relative mt-12 border-l border-white/10 md:ml-4">
          {ERAS.map((era) => (
            <li key={era.years} className="group relative pb-12 pl-8 last:pb-0 md:pl-12">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rotate-45 bg-carbon-950 ring-2 ring-rosso transition group-hover:bg-rosso" />
              <p className="font-mono text-sm text-rosso">{era.years}</p>
              <h3 className="mt-1 text-2xl font-black uppercase italic md:text-3xl">{era.title}</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-ash">{era.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Iconic cars ── */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="eyebrow">The garage</p>
        <h2 className="mt-3 text-4xl font-black uppercase italic md:text-5xl">Iconic cars</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARS.map((car) => (
            <article
              key={car.name}
              className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-sm border border-white/5 bg-carbon-900"
            >
              {car.image && (
                // Remote photo from Wikimedia, loaded straight from their servers
                <Image
                  src={car.image}
                  alt={`Ferrari ${car.name} (${car.year})`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/60 to-carbon-950/0" />
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-rosso transition duration-500 group-hover:scale-x-100" />
              <div className="relative p-5">
                <p className="font-mono text-sm text-rosso">{car.year}</p>
                <h3 className="mt-1 text-3xl font-black uppercase italic">{car.name}</h3>
                <p className="mt-1 text-sm leading-snug text-chalk/80">{car.fact}</p>
                {car.credit && (
                  <a
                    href={car.credit.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 block font-mono text-[10px] text-white/40 transition hover:text-white/80"
                  >
                    Photo: {car.credit.author} · {car.credit.license}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Champions ── */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="eyebrow">Hall of fame</p>
        <h2 className="mt-3 text-4xl font-black uppercase italic md:text-5xl">World champions</h2>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {CHAMPIONS.map((c) => (
            <li key={c.name} className="flex items-center justify-between gap-4 bg-carbon-950 p-5 transition hover:bg-carbon-900">
              <div>
                <p className="text-xl font-bold">{c.name}</p>
                <p className="mt-1 font-mono text-xs text-ash">{c.years.join(" · ")}</p>
              </div>
              <span className="text-4xl font-black italic text-rosso tabular-nums">×{c.years.length}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── This season ── */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="eyebrow">Live data</p>
        <h2 className="mt-3 text-4xl font-black uppercase italic md:text-5xl">This season</h2>
        <div className="mt-10">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-sm bg-carbon-900" />}>
            <FerrariSeason />
          </Suspense>
        </div>
      </section>
    </>
  );
}

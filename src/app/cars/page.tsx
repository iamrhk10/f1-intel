import { CarAnatomy } from "@/components/cars/CarAnatomy";
import { EXPLAINERS, NUMBERS_2026 } from "@/lib/cars";

export const metadata = {
  title: "Cars & Tech",
  description:
    "How a modern Formula 1 car works, part by part, and what changed under the 2026 rules: power units, active aero, weight and more.",
};

export default function CarsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="track-grid absolute inset-0" />
        <div className="absolute -right-40 top-0 h-full w-[50%] -skew-x-[18deg] bg-gradient-to-l from-rosso/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-20">
          <p className="eyebrow">Engineering, explained</p>
          <h1 className="mt-4 text-6xl font-black uppercase italic leading-[0.9] md:text-8xl">
            Cars &amp; <span className="text-rosso">tech</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ash">
            2026 brought the biggest rule change in F1&apos;s history: new engines, new aero, lighter
            cars. Here&apos;s how a modern F1 car works, one part at a time.
          </p>
        </div>
      </section>

      {/* Interactive anatomy */}
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <h2 className="text-4xl font-black uppercase italic md:text-5xl">Anatomy of an F1 car</h2>
        <div className="mt-10">
          <CarAnatomy />
        </div>
      </section>

      {/* 2026 in numbers */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="eyebrow">The 2026 reset</p>
        <h2 className="mt-3 text-4xl font-black uppercase italic md:text-5xl">By the numbers</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {NUMBERS_2026.map((n) => (
            <div key={n.label} className="bg-carbon-950 p-6 transition hover:bg-carbon-900">
              <p className="text-5xl font-black italic tabular-nums">
                {n.value}
                <span className="ml-1 text-2xl text-rosso">{n.unit}</span>
              </p>
              <p className="mt-2 font-semibold uppercase tracking-wide">{n.label}</p>
              <p className="mt-1 font-mono text-xs text-ash">{n.was}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explainers */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="eyebrow">What it means on track</p>
        <h2 className="mt-3 text-4xl font-black uppercase italic md:text-5xl">The big three changes</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {EXPLAINERS.map((e, i) => (
            <article key={e.title} className="carbon-weave relative overflow-hidden rounded-sm border border-white/5 p-7">
              <span className="pointer-events-none absolute -right-2 -top-4 text-9xl font-black italic text-white/[0.03]">
                0{i + 1}
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-rosso">{e.tag}</p>
              <h3 className="mt-3 text-2xl font-black uppercase italic leading-tight">{e.title}</h3>
              <p className="mt-3 leading-relaxed text-ash">{e.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 font-mono text-[11px] text-ash">
          Sources: Formula 1, the FIA, and team regulation explainers (2026).
        </p>
      </section>
    </>
  );
}

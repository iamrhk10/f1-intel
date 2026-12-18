import Link from "next/link";
import { ENGINEER, SITE } from "@/lib/site";

const EXPLORE = [
  { href: "/races", label: "Races" },
  { href: "/teams", label: "Teams & Drivers" },
  { href: "/cars", label: "Cars & Tech" },
  { href: "/ferrari", label: "Ferrari" },
];

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="mt-28 border-t border-white/5 bg-carbon-950">
      {/* Engineer banner */}
      <div className="border-b border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Designed &amp; engineered by</p>
            <p className="mt-3 text-3xl font-black uppercase italic md:text-4xl">{ENGINEER.name}</p>
            <p className="mt-1 text-ash">
              {ENGINEER.role} · Next.js, TypeScript, data-driven web apps
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {ENGINEER.linkedin && (
              <a
                href={ENGINEER.linkedin}
                target="_blank"
                rel="noreferrer"
                className="-skew-x-12 bg-rosso px-5 py-3 font-bold uppercase tracking-wide text-white transition hover:bg-rosso-dark"
              >
                <span className="inline-block skew-x-12">Connect on LinkedIn ↗</span>
              </a>
            )}
            <a
              href={ENGINEER.github}
              target="_blank"
              rel="noreferrer"
              className="-skew-x-12 border border-white/25 px-5 py-3 font-bold uppercase tracking-wide transition hover:border-white/60"
            >
              <span className="inline-block skew-x-12">GitHub ↗</span>
            </a>
            <a
              href={SITE.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="-skew-x-12 border border-white/25 px-5 py-3 font-bold uppercase tracking-wide transition hover:border-white/60"
            >
              <span className="inline-block skew-x-12">Source code ↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 text-sm text-ash md:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="text-xl font-black uppercase italic text-chalk">
            R<span className="text-rosso">BOX</span>
          </p>
          <p className="max-w-md leading-relaxed">{SITE.tagline}</p>
          <p className="font-mono text-xs text-chalk/60">
            Named after &ldquo;box, box&rdquo;, the radio call that brings a driver into the pits.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-chalk/70">Explore</p>
          <ul className="mt-4 space-y-2">
            {EXPLORE.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-chalk">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-chalk/70">Built with</p>
          <ul className="mt-4 space-y-2">
            <li>Next.js 16 &amp; TypeScript</li>
            <li>Tailwind CSS</li>
            <li>
              Race data:{" "}
              <a className="text-chalk underline-offset-4 hover:underline" href="https://github.com/jolpica/jolpica-f1" target="_blank" rel="noreferrer">
                Jolpica-F1
              </a>
            </li>
            <li>Hosted on Vercel</li>
          </ul>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs leading-relaxed text-ash/80 md:flex-row md:justify-between">
          <p className="max-w-3xl">
            An unofficial fan project, not affiliated with, endorsed by or connected to Formula 1, the FIA,
            Scuderia Ferrari or any team. F1 and FORMULA ONE are trademarks of Formula One Licensing B.V.
            Ferrari is a trademark of Ferrari S.p.A. Photos are credited on the page where they appear.
          </p>
          <p className="shrink-0 font-mono">
            © {year} {ENGINEER.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

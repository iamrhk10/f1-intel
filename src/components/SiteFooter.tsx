export function SiteFooter() {
    return (
      <footer className="mt-24 border-t border-white/5 bg-carbon-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 text-sm text-ash md:grid-cols-[2fr_1fr]">
          <div className="space-y-3">
            <p className="font-black uppercase italic text-chalk">
              R<span className="text-rosso">BOX</span>
            </p>
            <p className="font-mono text-xs text-chalk/70">
              Named after &ldquo;box, box&rdquo;, the radio call that brings a driver into the pits.
            </p>
            <p className="max-w-xl leading-relaxed">
              An unofficial fan project. Not affiliated with, endorsed by, or connected to
              Formula 1, the FIA, Scuderia Ferrari or any team. F1, FORMULA ONE and related
              marks are trademarks of Formula One Licensing B.V. Ferrari is a trademark of
              Ferrari S.p.A.
            </p>
          </div>
          <div className="space-y-2 md:text-right">
            <p>
              Race data:{" "}
              <a
                className="text-chalk underline-offset-4 hover:underline"
                href="https://github.com/jolpica/jolpica-f1"
                target="_blank"
                rel="noreferrer"
              >
                Jolpica-F1
              </a>
            </p>
            <p className="font-mono text-xs">Built with Next.js · Deployed on Vercel</p>
          </div>
        </div>
      </footer>
    );
  }
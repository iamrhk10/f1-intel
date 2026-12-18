"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/races", label: "Races" },
  { href: "/teams", label: "Teams & Drivers" },
  { href: "/cars", label: "Cars & Tech" },
  { href: "/ferrari", label: "Ferrari", accent: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-carbon-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo />
          <span className="text-lg font-black uppercase italic tracking-tight">
            Slip<span className="text-rosso">stream</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                  active ? "text-white" : "text-ash hover:text-white"
                } ${item.accent ? "text-rosso hover:text-rosso" : ""}`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[13px] h-[3px] -skew-x-12 bg-rosso" />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          className="rounded p-2 text-ash hover:text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/5 px-5 pb-4 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block py-3 text-base font-semibold uppercase tracking-wide ${
                item.accent ? "text-rosso" : "text-chalk"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

/** Our own logo: three slanted speed bars. */
function Logo() {
  return (
    <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden>
      <path d="M8 0h22l-4 6H4z" fill="var(--color-rosso)" />
      <path d="M5 8h18l-4 5H1z" fill="var(--color-chalk)" opacity="0.9" />
      <path d="M3 15h12l-3 5H0z" fill="var(--color-chalk)" opacity="0.5" />
    </svg>
  );
}
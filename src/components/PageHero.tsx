import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/lib/photos";

/**
 * Shared page header: text on the left, a full-height photo on the right
 * that fades into the page. On phones the photo sits behind the text, darkened.
 */
export function PageHero({
  eyebrow,
  title,
  blurb,
  photo,
  tall = false,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  blurb: string;
  photo: Photo;
  tall?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="track-grid absolute inset-0" />

      {/* Photo: full background on phones, right 60% on laptops */}
      <div className="absolute inset-0 overflow-hidden lg:left-auto lg:w-[60%]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          unoptimized
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="hero-zoom object-cover"
          style={{ objectPosition: photo.position ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon-950 via-carbon-950/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-carbon-950/30" />
      </div>
      <div className="absolute inset-0 bg-carbon-950/70 lg:hidden" />

      <div
        className={`relative mx-auto flex max-w-7xl flex-col justify-center px-5 py-20 ${
          tall ? "min-h-[82vh]" : "min-h-[62vh]"
        }`}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-6xl font-black uppercase italic leading-[0.9] tracking-tight md:text-8xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-chalk/80">{blurb}</p>
        {children}
      </div>

      <a
        href={photo.credit.url}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-3 right-4 font-mono text-[10px] text-white/40 transition hover:text-white/80"
      >
        Photo: {photo.credit.author} · {photo.credit.license}
      </a>
    </section>
  );
}

import Link from "next/link";

export function ComingSoon({ title, blurb }: { title: string; blurb: string }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <p className="eyebrow">In the garage</p>
      <h1 className="mt-4 text-5xl font-black uppercase italic md:text-7xl">{title}</h1>
      <p className="mt-4 max-w-xl text-lg text-ash">{blurb}</p>
      <Link href="/" className="mt-8 inline-block font-semibold uppercase tracking-wide text-rosso">
        ← Back to home
      </Link>
    </section>
  );
}

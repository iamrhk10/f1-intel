import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource/titillium-web/400.css";
import "@fontsource/titillium-web/600.css";
import "@fontsource/titillium-web/700.css";
import "@fontsource/titillium-web/900.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Slipstream: Formula 1 data, cars & tech",
    template: "%s · Slipstream",
  },
  description:
    "An unofficial Formula 1 fan site: live standings, race results, how F1 cars work, and a deep dive into Scuderia Ferrari.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col">
        {/* The header reads the current URL, so it gets its own loading boundary */}
        <Suspense fallback={<div className="sticky top-0 z-50 h-16 border-b border-white/5 bg-carbon-950/80" />}>
          <SiteHeader />
        </Suspense>
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

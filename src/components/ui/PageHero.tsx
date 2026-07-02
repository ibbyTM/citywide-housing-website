import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { AnimatedGroup } from "@/components/ui/AnimatedGroup";
import { SectionLabel } from "@/components/ui/SectionLabel";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * PageHero — the dark, editorial hero shared across inner pages.
 * Warm ink background, fine grain, a single soft brass glow, serif headline.
 * 60% content / 40% optional stat panel.
 */
export function PageHero({
  label,
  headline,
  subtext,
  ctas,
  aside,
}: {
  label: string;
  headline: ReactNode;
  subtext: string;
  ctas: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* Soft warm glow (no SaaS blue blobs) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 h-[34rem] w-[34rem] rounded-full bg-brass/10 blur-[90px]"
      />
      {/* Fine grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-overlay"
        style={{ backgroundImage: GRAIN, backgroundSize: "180px 180px" }}
      />
      {/* Bottom hairline glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent"
      />

      <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center gap-16 px-6 pb-20 pt-36 lg:grid lg:grid-cols-5 lg:items-center lg:gap-12 lg:px-8">
        {/* Left — 60% */}
        <AnimatedGroup trigger="mount" className="lg:col-span-3">
          <SectionLabel light>{label}</SectionLabel>
          <h1 className="font-serif text-[2.25rem] font-normal leading-[1.08] tracking-[-0.01em] text-ivory sm:text-5xl lg:text-[68px]">
            {headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:mt-7 sm:text-lg">
            {subtext}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">{ctas}</div>
        </AnimatedGroup>

        {/* Right — 40% */}
        {aside && (
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="lg:col-span-2"
          >
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}

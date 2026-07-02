import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE } from "@/lib/motion";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

// Per-line mask reveal for the headline.
const lineInner: Variants = {
  hidden: { y: "115%" },
  visible: { y: 0, transition: { duration: 1, ease: EASE } },
};

const HEADLINE: { text: string; em?: boolean }[] = [
  { text: "Secure income." },
  { text: "Social impact." },
  { text: "Properties with " },
];

const STATS = [
  { value: "3–5", label: "Year lease terms" },
  { value: "Decent Homes", label: "Standard certified" },
  { value: "5", label: "Regions across England" },
];

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* Background image — slow Ken Burns */}
      <motion.img
        src="/hero-residence.jpg"
        alt="A refined residential interior"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: EASE }}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ filter: "brightness(0.92) saturate(0.92)" }}
      />

      {/* Scrims */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/55"
      />

      {/* Grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.10] mix-blend-overlay"
        style={{ backgroundImage: GRAIN, backgroundSize: "180px 180px" }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 lg:px-8"
      >
        {/* Centered content */}
        <div className="flex flex-1 flex-col justify-center pt-32">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <motion.div
              variants={rise}
              className="flex items-center gap-3.5"
            >
              <span className="h-px w-10 bg-brass" />
              <span className="text-[12px] font-medium uppercase tracking-label text-brass-light">
                Supported Housing Specialists
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="mt-6 font-serif text-[2.25rem] font-normal leading-[1.06] tracking-[-0.01em] text-ivory sm:mt-7 sm:text-6xl lg:text-[5rem]">
              {HEADLINE.map((line) => (
                <span key={line.text} className="block overflow-hidden">
                  <motion.span variants={lineInner} className="block">
                    {line.text}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden">
                <motion.span variants={lineInner} className="block">
                  <span className="italic text-brass-light">purpose.</span>
                </motion.span>
              </span>
            </h1>

            {/* Subtext */}
            <motion.p
              variants={rise}
              className="mt-6 max-w-xl font-sans text-base leading-relaxed text-ivory/70 sm:mt-8 sm:text-lg"
            >
              Citywide Housing Group is the bridge between private property
              ownership and the supported housing sector across the UK.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={rise}
              className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Link
                to="/property-owners"
                className="group inline-flex h-12 items-center justify-center gap-2.5 bg-ivory px-7 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-brass-light"
              >
                Submit Your Property
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex h-12 items-center justify-center gap-2.5 border border-ivory/30 px-7 text-sm font-medium text-ivory transition-colors duration-300 hover:border-ivory/70 hover:bg-ivory/[0.06]"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Stat strip */}
        <motion.div
          variants={rise}
          className="grid grid-cols-1 border-t border-ivory/15 py-9 sm:grid-cols-3"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={
                i > 0
                  ? "border-t border-ivory/15 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0"
                  : "pt-5 sm:pt-0"
              }
            >
              <div className="font-serif text-2xl font-normal text-ivory">
                {stat.value}
              </div>
              <div className="mt-1.5 text-[11px] font-medium uppercase tracking-label text-ivory/50">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

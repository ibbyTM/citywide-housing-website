import {
  ArrowRight,
  Building2,
  ShieldCheck,
  MapPin,
  TrendingDown,
  Search,
  ClipboardCheck,
  FileText,
  KeyRound,
} from "lucide-react";
import { HomeHero } from "@/components/ui/HomeHero";
import { Button } from "@/components/ui/Button";
import { MarqueeTicker } from "@/components/ui/MarqueeTicker";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AudienceCard } from "@/components/ui/AudienceCard";
import { BentoGrid, BentoCard } from "@/components/ui/BentoGrid";
import { ComplianceGrid } from "@/components/ui/ComplianceGrid";
import RadialOrbitalTimeline, {
  type TimelineItem,
} from "@/components/ui/radial-orbital-timeline";
import { Gallery4, type Gallery4Item } from "@/components/ui/gallery4";
import { StaggerContainer, FadeUp } from "@/lib/motion";
import { PROCESS_STEPS, COMPLIANCE_ITEMS } from "@/lib/content";

const REGION_ITEMS: Gallery4Item[] = [
  {
    id: "greater-manchester",
    title: "Greater Manchester",
    description:
      "Strong demand and dense supported-housing networks across the city region.",
    href: "/housing-providers",
    image: "/regions/greater-manchester.jpg",
  },
  {
    id: "yorkshire",
    title: "Yorkshire",
    description:
      "From city terraces to market towns — varied stock for varied schemes.",
    href: "/housing-providers",
    image: "/regions/yorkshire.jpg",
  },
  {
    id: "north-west",
    title: "North West",
    description:
      "Established provider partnerships and a steady pipeline of suitable homes.",
    href: "/housing-providers",
    image: "/regions/north-west.jpg",
  },
  {
    id: "east-midlands",
    title: "East Midlands",
    description:
      "Growing supported-accommodation need across the region's towns and cities.",
    href: "/housing-providers",
    image: "/regions/east-midlands.jpg",
  },
  {
    id: "north-east",
    title: "North East",
    description:
      "Urban centres and regeneration creating long-term housing opportunity.",
    href: "/housing-providers",
    image: "/regions/north-east.jpg",
  },
];

const PROCESS_ICONS = [Search, ClipboardCheck, FileText, KeyRound, ShieldCheck];

// Map the 5 process steps onto the orbital timeline shape.
const PROCESS_TIMELINE: TimelineItem[] = PROCESS_STEPS.map((step, i) => ({
  id: i + 1,
  title: step.title,
  date: `Stage 0${i + 1}`,
  content: step.long,
  category: "Our process",
  icon: PROCESS_ICONS[i],
  relatedIds: [i, i + 2].filter((n) => n >= 1 && n <= PROCESS_STEPS.length),
  energy: Math.round(((i + 1) / PROCESS_STEPS.length) * 100),
}));

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <HomeHero />

      {/* ---------- MARQUEE ---------- */}
      <MarqueeTicker />

      {/* ---------- AUDIENCE ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="WHO WE WORK WITH">
            Three partnerships.{" "}
            <span className="text-brand-blue">One mission.</span>
          </SectionHeading>

          <StaggerContainer
            stagger={0.15}
            className="mt-10 sm:mt-16 grid grid-cols-1 gap-12 md:grid-cols-3"
          >
            <AudienceCard
              label="PROPERTY OWNERS"
              headline="Long-term income from your existing portfolio"
              body="We manage your transition into supported housing — from compliance to placement, every step guided."
              ctaLabel="See if your property qualifies"
              to="/property-owners"
            />
            <AudienceCard
              label="INVESTORS"
              headline="Supported housing as a secure asset class"
              body="Public-backed lease income with reduced void risk and professional HPO management."
              ctaLabel="Start your investment journey"
              to="/investors"
            />
            <AudienceCard
              label="HOUSING PROVIDERS"
              headline="A reliable pipeline of compliant properties"
              body="Scalable, HPO-managed stock aligned with your scheme requirements and regulatory standards."
              ctaLabel="Partner with us"
              to="/housing-providers"
            />
          </StaggerContainer>
        </div>
      </section>

      {/* ---------- HOW IT WORKS (orbital timeline) ---------- */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass/10 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <SectionHeading label="OUR PROCESS" light align="center">
              A structured,{" "}
              <span className="italic text-brass">predictable process.</span>
            </SectionHeading>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ivory/60">
              Five guided stages, from first review to ongoing management. Select
              a stage to explore what it involves.
            </p>
          </div>

          <div className="mt-8">
            <RadialOrbitalTimeline timelineData={PROCESS_TIMELINE} />
          </div>
        </div>
      </section>

      {/* ---------- BENTO ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="WHY CITYWIDE">
            Built on <span className="text-brand-blue">governance</span> and
            assurance.
          </SectionHeading>

          <BentoGrid className="mt-10 sm:mt-16">
            <BentoCard
              variant="navy"
              className="lg:col-span-2"
              icon={Building2}
              title="Housing-Backed Income"
              description="Long-term commercial leases backed by housing providers — not dependent on individual tenants."
            />
            <BentoCard
              variant="white"
              icon={ShieldCheck}
              title="Decent Homes Standard"
              description="Every property certified before placement."
            />
            <BentoCard
              variant="blue"
              icon={Building2}
              title="Dedicated HPO"
              description="Your Housing Partnership Officer manages every step."
            />
            <BentoCard variant="white" title="3–5 Year Leases" />
            <BentoCard variant="white" icon={MapPin} title="5 Regions" />
            <BentoCard
              variant="white"
              icon={TrendingDown}
              title="Reduced Void Risk"
            />
          </BentoGrid>
        </div>
      </section>

      {/* ---------- REGIONS GALLERY ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <FadeUp>
            <Gallery4
              tone="light"
              label="WHERE WE WORK"
              title="Five regions, one standard."
              description="We operate across five regions in England, matching properties to genuine supported-housing demand in each."
              items={REGION_ITEMS}
            />
          </FadeUp>
        </div>
      </section>

      {/* ---------- COMPLIANCE ---------- */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="COMPLIANCE & STANDARDS" light>
            Governance and assurance{" "}
            <span className="text-brand-blue">at our core.</span>
          </SectionHeading>

          <div className="mt-10 sm:mt-16">
            <ComplianceGrid items={COMPLIANCE_ITEMS} />
          </div>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 text-center lg:px-8">
          <FadeUp>
            <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] text-ink sm:text-4xl lg:text-5xl">
              Ready to work with{" "}
              <span className="italic text-brass">Citywide?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              Whether you're a property owner, investor or housing provider — we'd
              like to hear from you.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Button to="/property-owners" variant="navy">
                Submit Your Property <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="blue">
                Partner With Us <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}

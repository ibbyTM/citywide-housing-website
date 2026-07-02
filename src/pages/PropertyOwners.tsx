import {
  ArrowRight,
  Check,
  TrendingUp,
  TrendingDown,
  UserCheck,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { StatRow } from "@/components/ui/StatRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessStep } from "@/components/ui/ProcessStep";
import { BentoGrid, BentoCard } from "@/components/ui/BentoGrid";
import { Accordion } from "@/components/ui/Accordion";
import { CTABanner } from "@/components/ui/CTABanner";
import { StaggerContainer, StaggerItem, FadeUp } from "@/lib/motion";
import { PROCESS_STEPS, FAQ_OWNERS } from "@/lib/content";

const EXISTING_DOCS = ["EPC", "EICR", "Gas Safety Certificate"];
const ADDED_DOCS = [
  "Fire Risk Assessment",
  "Emergency Lighting",
  "Asbestos Report",
  "Legionella Assessment",
  "HMO Licence (if applicable)",
];

function DocList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <StaggerItem>
      <div className="border-t border-navy pt-8">
        <h3 className="font-serif text-xl font-normal text-ink">{title}</h3>
        <ul className="mt-6 space-y-4">
          {items.map((doc) => (
            <li key={doc} className="flex items-center gap-3">
              <Check className="h-5 w-5 shrink-0 text-brand-blue" strokeWidth={2.5} />
              <span className="text-base text-body">{doc}</span>
            </li>
          ))}
        </ul>
      </div>
    </StaggerItem>
  );
}

export default function PropertyOwners() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <PageHero
        label="PROPERTY OWNERS"
        headline={
          <>
            Your property.
            <br />
            <span className="text-brand-blue">Long-term income.</span>
          </>
        }
        subtext="We transition private-let properties into supported accommodation — managing compliance, onboarding and placement so you don't have to."
        ctas={
          <Button to="/contact" variant="white">
            See If Your Property Qualifies <ArrowRight className="h-4 w-4" />
          </Button>
        }
        aside={
          <div className="flex flex-col">
            <StatRow
              first
              value="Hands-Off Investor"
              size="md"
              label={["3–10 properties"]}
            />
            <StatRow
              value="Accidental Landlord"
              size="md"
              label={["1–2 properties"]}
            />
            <StatRow
              value="Portfolio Builder"
              size="md"
              label={["HMOs, mixed-use"]}
            />
          </div>
        }
      />

      {/* ---------- HOW IT WORKS (expanded) ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="OUR PROCESS">
            From private let to{" "}
            <span className="text-brand-blue">supported housing.</span>
          </SectionHeading>

          <StaggerContainer className="mt-10 sm:mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <ProcessStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.long}
              />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ---------- BENEFITS BENTO ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="THE BENEFITS">
            Income, assurance and{" "}
            <span className="text-brand-blue">impact.</span>
          </SectionHeading>

          <BentoGrid className="mt-10 sm:mt-16">
            <BentoCard
              variant="navy"
              className="lg:col-span-2"
              icon={TrendingUp}
              title="Stable Income"
              description="Long-term commercial leases backed by housing providers give you predictable, housing-backed income."
            />
            <BentoCard
              variant="blue"
              icon={TrendingDown}
              title="Reduced Voids"
              description="Lease-backed arrangements reduce void risk compared with private lets."
            />
            <BentoCard
              variant="white"
              icon={UserCheck}
              title="Dedicated HPO"
              description="A single Housing Partnership Officer manages every step on your behalf."
            />
            <BentoCard
              variant="white"
              icon={ShieldCheck}
              title="Compliance Support"
              description="We guide you through every standard and keep it maintained."
            />
            <BentoCard
              variant="white"
              icon={HeartHandshake}
              title="Social Impact"
              description="Your property helps house people who need supported accommodation."
            />
          </BentoGrid>
        </div>
      </section>

      {/* ---------- COMPLIANCE DOCUMENTS ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="COMPLIANCE & DOCUMENTS">
            The paperwork,{" "}
            <span className="text-brand-blue">made clear.</span>
          </SectionHeading>

          <StaggerContainer className="mt-10 sm:mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
            <DocList title="Documents you'll already have" items={EXISTING_DOCS} />
            <DocList title="Supported housing adds" items={ADDED_DOCS} />
          </StaggerContainer>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="FAQ">
            Property owner{" "}
            <span className="text-brand-blue">questions.</span>
          </SectionHeading>
          <FadeUp className="mt-12">
            <Accordion items={FAQ_OWNERS} />
          </FadeUp>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <CTABanner
        label="GET STARTED"
        title={
          <>
            See if your property{" "}
            <span className="text-brand-blue">qualifies.</span>
          </>
        }
        subtitle="Tell us about your property and we'll assess its suitability for supported housing."
      >
        <Button to="/contact" variant="blue">
          See If Your Property Qualifies <ArrowRight className="h-4 w-4" />
        </Button>
      </CTABanner>
    </>
  );
}

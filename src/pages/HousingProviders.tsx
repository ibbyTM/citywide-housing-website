import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { StatRow } from "@/components/ui/StatRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessStep } from "@/components/ui/ProcessStep";
import { ComplianceGrid } from "@/components/ui/ComplianceGrid";
import { CTABanner } from "@/components/ui/CTABanner";
import { StaggerContainer, StaggerItem, FadeUp } from "@/lib/motion";
import {
  PROCESS_STEPS,
  COMPLIANCE_ITEMS,
  PROVIDER_COMPLIANCE_EXTRA,
} from "@/lib/content";
import { REGIONS } from "@/lib/site";

const OFFERINGS = [
  {
    label: "QUALITY STOCK",
    title: "Decent Homes certified",
    body: "Every property meets the Decent Homes Standard and is certified before placement.",
  },
  {
    label: "SCALABLE ACCESS",
    title: "A reliable pipeline",
    body: "Access a steady supply of compliant stock that you can scale with as schemes grow.",
  },
  {
    label: "HPO ONBOARDING",
    title: "Managed end to end",
    body: "Dedicated Housing Partnership Officers handle onboarding and coordination throughout.",
  },
  {
    label: "LONG-TERM LEASES",
    title: "Three to five years",
    body: "Commercial leases of three to five years provide stability and continuity of supply.",
  },
];

export default function HousingProviders() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <PageHero
        label="HOUSING PROVIDERS"
        headline={
          <>
            Compliant properties.
            <br />
            <span className="text-brand-blue">At scale.</span>
          </>
        }
        subtext="A strategic asset partner for housing providers seeking reliable, compliant stock for supported accommodation schemes."
        ctas={
          <Button to="/contact" variant="white">
            Partner With Us <ArrowRight className="h-4 w-4" />
          </Button>
        }
        aside={
          <div className="flex flex-col">
            <StatRow first value="5" label={["Regions Across", "England"]} />
            <StatRow
              value="Decent Homes"
              size="md"
              label={["Standard Certified"]}
            />
            <StatRow value="3–5" label={["Year Commercial", "Lease Terms"]} />
          </div>
        }
      />

      {/* ---------- WHAT WE OFFER ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="WHAT WE OFFER">
            Reliable stock,{" "}
            <span className="text-brand-blue">reliably managed.</span>
          </SectionHeading>

          <StaggerContainer className="mt-10 sm:mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {OFFERINGS.map((item) => (
              <StaggerItem key={item.label}>
                <motion.div
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  className="flex h-full flex-col border-t border-navy pt-8"
                >
                  <span className="text-[12px] font-semibold uppercase tracking-label text-brand-blue">
                    {item.label}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-normal leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-body">
                    {item.body}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ---------- HOW WE WORK ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="HOW WE WORK">
            A structured partnership{" "}
            <span className="text-brand-blue">process.</span>
          </SectionHeading>

          <StaggerContainer className="mt-10 sm:mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <ProcessStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.short}
              />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ---------- COMPLIANCE & GOVERNANCE ---------- */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="COMPLIANCE & GOVERNANCE" light>
            Governance and assurance{" "}
            <span className="text-brand-blue">at our core.</span>
          </SectionHeading>

          <div className="mt-10 sm:mt-16">
            <ComplianceGrid
              items={[...COMPLIANCE_ITEMS, ...PROVIDER_COMPLIANCE_EXTRA]}
            />
          </div>
        </div>
      </section>

      {/* ---------- REGIONS ---------- */}
      <section className="bg-navy border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="WHERE WE OPERATE" light align="center">
            Five regions{" "}
            <span className="text-brand-blue">across England.</span>
          </SectionHeading>

          <FadeUp className="mt-14">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              {REGIONS.map((region, i) => (
                <span key={region} className="flex items-center gap-6">
                  <span className="font-serif text-2xl font-normal tracking-tight text-ivory sm:text-3xl">
                    {region}
                  </span>
                  {i < REGIONS.length - 1 && (
                    <span className="hidden h-7 w-px bg-brand-blue sm:inline-block" />
                  )}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <CTABanner
        label="PARTNER WITH US"
        title={
          <>
            Build a reliable pipeline of{" "}
            <span className="text-brand-blue">compliant stock.</span>
          </>
        }
        subtitle="Talk to our team about supporting your supported accommodation schemes."
      >
        <Button to="/contact" variant="blue">
          Partner With Us <ArrowRight className="h-4 w-4" />
        </Button>
      </CTABanner>
    </>
  );
}

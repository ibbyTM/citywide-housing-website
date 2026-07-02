import { ArrowRight, Building2, ShieldCheck, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { StatRow } from "@/components/ui/StatRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoGrid, BentoCard } from "@/components/ui/BentoGrid";
import { ComplianceGrid } from "@/components/ui/ComplianceGrid";
import { CTABanner } from "@/components/ui/CTABanner";
import { Features } from "@/components/ui/features";
import { COMPLIANCE_ITEMS } from "@/lib/content";

export default function About() {
  return (
    <>
      <PageHero
        label="ABOUT"
        headline={
          <>
            The bridge between ownership{" "}
            <span className="text-brand-blue">and impact.</span>
          </>
        }
        subtext="Citywide Housing Group connects private property ownership with the supported housing sector across the UK — handling compliance, onboarding and placement so every property delivers secure income and social value."
        ctas={
          <Button to="/contact" variant="white">
            Partner With Us <ArrowRight className="h-4 w-4" />
          </Button>
        }
        aside={
          <div className="flex flex-col">
            <StatRow first value="3–5" label={["Year Commercial", "Lease Terms"]} />
            <StatRow value="Decent Homes" size="md" label={["Standard Certified"]} />
            <StatRow value="5" label={["Regions Across", "England"]} />
          </div>
        }
      />

      {/* What we do */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="WHAT WE DO">
            Properties with{" "}
            <span className="text-brand-blue">purpose.</span>
          </SectionHeading>

          <BentoGrid className="mt-10 sm:mt-16">
            <BentoCard
              variant="navy"
              className="lg:col-span-2"
              icon={Building2}
              title="A specialist partner"
              description="We work with property owners, investors and housing providers to transition properties into well-managed supported accommodation."
            />
            <BentoCard
              variant="blue"
              icon={ShieldCheck}
              title="Governance first"
              description="Every property is certified and compliant before placement."
            />
            <BentoCard
              variant="white"
              icon={HeartHandshake}
              title="Social impact"
              description="We help house people who need supported accommodation, with secure income for owners."
            />
            <BentoCard
              variant="white"
              icon={Building2}
              title="Hands-off management"
              description="A dedicated Housing Partnership Officer manages every step on your behalf."
            />
          </BentoGrid>
        </div>
      </section>

      {/* The Citywide difference */}
      <Features />

      {/* Compliance */}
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

      <CTABanner
        label="WORK WITH US"
        title={
          <>
            Ready to work with{" "}
            <span className="text-brand-blue">Citywide?</span>
          </>
        }
        subtitle="Whether you're a property owner, investor or housing provider — we'd like to hear from you."
      >
        <Button to="/property-owners" variant="white">
          Submit Your Property <ArrowRight className="h-4 w-4" />
        </Button>
        <Button to="/contact" variant="blue">
          Partner With Us <ArrowRight className="h-4 w-4" />
        </Button>
      </CTABanner>
    </>
  );
}

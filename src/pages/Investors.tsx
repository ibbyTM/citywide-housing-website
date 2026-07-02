import {
  ArrowRight,
  Check,
  Landmark,
  TrendingDown,
  ShieldCheck,
  LineChart,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { StatRow } from "@/components/ui/StatRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoGrid, BentoCard } from "@/components/ui/BentoGrid";
import { CTABanner } from "@/components/ui/CTABanner";
import { StaggerContainer, StaggerItem } from "@/lib/motion";

const LEASE_MODELS = [
  {
    term: "3-Year Lease",
    summary: "A shorter commitment with the same housing-backed security.",
    points: [
      "Three-year commercial lease term",
      "Housing-backed rental agreement",
      "Reduced void risk versus private lets",
      "Dedicated Housing Partnership Officer",
    ],
  },
  {
    term: "5-Year Lease",
    summary: "A longer horizon for maximum income predictability.",
    points: [
      "Five-year commercial lease term",
      "Housing-backed rental agreement",
      "Long-term, predictable income",
      "Ongoing HPO oversight and compliance",
    ],
  },
];

function LeaseModel({
  term,
  summary,
  points,
}: {
  term: string;
  summary: string;
  points: string[];
}) {
  return (
    <StaggerItem>
      <div className="flex h-full flex-col border-t border-navy pt-8">
        <h3 className="font-serif text-xl font-normal text-ink sm:text-2xl">{term}</h3>
        <p className="mt-3 text-base leading-relaxed text-body">{summary}</p>
        <ul className="mt-8 space-y-4">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <Check
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                strokeWidth={2.5}
              />
              <span className="text-base text-body">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </StaggerItem>
  );
}

export default function Investors() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <PageHero
        label="INVESTORS"
        headline={
          <>
            Supported housing.
            <br />
            <span className="text-brand-blue">Investor-grade returns.</span>
          </>
        }
        subtext="Long-term, public-backed lease income with reduced void risk and professional management."
        ctas={
          <>
            <Button to="/contact" variant="white">
              Start Your Investment Journey <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/contact" variant="white-outline">
              Discuss an Opportunity <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        }
        aside={
          <div className="flex flex-col">
            <StatRow first value="3–5 Year" size="md" label={["Lease Terms"]} />
            <StatRow
              value="Housing-Backed"
              size="md"
              label={["Rental Agreements"]}
            />
            <StatRow value="Reduced" size="md" label={["Void Risk"]} />
          </div>
        }
      />

      {/* ---------- WHY SUPPORTED HOUSING ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="WHY SUPPORTED HOUSING">
            A secure{" "}
            <span className="text-brand-blue">asset class.</span>
          </SectionHeading>

          <BentoGrid className="mt-10 sm:mt-16 lg:grid-cols-2">
            <BentoCard
              variant="navy"
              icon={Landmark}
              title="Public-Backed Income"
              description="Lease income backed by housing providers rather than individual tenants — keeping returns resilient."
            />
            <BentoCard
              variant="blue"
              icon={TrendingDown}
              title="Reduced Void Risk"
              description="Commercial lease arrangements reduce voids compared with the private rental market."
            />
            <BentoCard
              variant="white"
              icon={ShieldCheck}
              title="Professional Management"
              description="A dedicated Housing Partnership Officer manages compliance and oversight throughout."
            />
            <BentoCard
              variant="white"
              icon={LineChart}
              title="Predictable Returns"
              description="Three to five-year lease terms provide long-term, predictable income."
            />
          </BentoGrid>
        </div>
      </section>

      {/* ---------- LEASE MODELS ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionHeading label="LEASE MODELS">
            Two terms.{" "}
            <span className="text-brand-blue">One standard of security.</span>
          </SectionHeading>

          <StaggerContainer className="mt-10 sm:mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
            {LEASE_MODELS.map((model) => (
              <LeaseModel key={model.term} {...model} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ---------- INVESTOR CTA ---------- */}
      <CTABanner
        label="INVEST WITH CITYWIDE"
        title={
          <>
            Looking to purchase a property for{" "}
            <span className="text-brand-blue">supported housing?</span>
          </>
        }
        subtitle="Speak with our team about an opportunity that fits your investment goals."
      >
        <Button to="/contact" variant="blue">
          Discuss an Investment Opportunity <ArrowRight className="h-4 w-4" />
        </Button>
      </CTABanner>
    </>
  );
}

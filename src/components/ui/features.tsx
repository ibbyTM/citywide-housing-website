import type { LucideIcon } from "lucide-react";
import { UserCheck, Landmark, ShieldCheck, HeartHandshake } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp, StaggerContainer, StaggerItem } from "@/lib/motion";

type Feature = { icon: LucideIcon; title: string; description: string };

const FEATURES: Feature[] = [
  {
    icon: UserCheck,
    title: "A single point of contact",
    description:
      "A dedicated Housing Partnership Officer manages compliance, onboarding and placement from end to end — so it stays hands-off for you.",
  },
  {
    icon: Landmark,
    title: "Housing-backed income",
    description:
      "Income comes from commercial leases with housing providers, not individual tenants — keeping returns resilient and predictable.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance maintained, not just met",
    description:
      "Every property is certified to the Decent Homes Standard and kept compliant for the full duration of the lease.",
  },
  {
    icon: HeartHandshake,
    title: "Properties with purpose",
    description:
      "Each home placed helps house people who need supported accommodation — secure income with genuine social value.",
  },
];

/**
 * Features — a two-column "why us" block: an architectural image alongside a
 * list of differentiators. Self-contained, brand-styled (ink / ivory / brass).
 */
export function Features() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          {/* Image */}
          <FadeUp>
            <div className="relative overflow-hidden rounded-card">
              <img
                src="/regions/east-midlands.jpg"
                alt="A supported-housing residence"
                className="aspect-[4/5] w-full object-cover lg:aspect-[5/6]"
                style={{ filter: "brightness(0.96) saturate(0.95)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
            </div>
          </FadeUp>

          {/* Content */}
          <div>
            <FadeUp>
              <SectionLabel>THE CITYWIDE DIFFERENCE</SectionLabel>
              <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] text-ink sm:text-4xl lg:text-5xl">
                Why owners and providers{" "}
                <span className="italic text-brass">choose us.</span>
              </h2>
            </FadeUp>

            <StaggerContainer className="mt-12 space-y-8">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <StaggerItem key={title}>
                  <div className="flex gap-5 border-t border-stone pt-6">
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brass/40 text-brass">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-normal text-ink">
                        {title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-body">
                        {description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

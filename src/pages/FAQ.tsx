import { Accordion, type QA } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeUp } from "@/lib/motion";
import {
  FAQ_PROCESS,
  FAQ_COMPLIANCE,
  FAQ_LEASE,
  FAQ_REPAIRS,
  FAQ_ONBOARDING,
} from "@/lib/content";

const CATEGORIES: { title: string; items: QA[] }[] = [
  { title: "Supported Housing Process", items: FAQ_PROCESS },
  { title: "Compliance & Documents", items: FAQ_COMPLIANCE },
  { title: "Lease Terms", items: FAQ_LEASE },
  { title: "Repairs & Maintenance", items: FAQ_REPAIRS },
  { title: "Onboarding", items: FAQ_ONBOARDING },
];

export default function FAQ() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24 lg:px-8">
        <SectionHeading label="FAQ">
          Common <span className="text-brand-blue">questions answered.</span>
        </SectionHeading>

        <div className="mt-10 sm:mt-16 space-y-16">
          {CATEGORIES.map((category) => (
            <FadeUp key={category.title}>
              <h2 className="mb-2 text-sm font-extrabold uppercase tracking-label text-brand-blue">
                {category.title}
              </h2>
              <Accordion items={category.items} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

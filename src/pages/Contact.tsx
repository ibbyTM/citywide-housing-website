import { useState, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

const fieldClass =
  "h-12 w-full rounded-card border border-slateborder bg-white px-4 text-base text-navy placeholder:text-slatenav focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue transition-colors";

const labelClass =
  "mb-2 block text-[12px] font-semibold uppercase tracking-label text-navy";

const DEPARTMENTS = [
  { name: "General", email: SITE.emails.general },
  { name: "Repairs", email: SITE.emails.repairs },
  { name: "Accounts", email: SITE.emails.accounts },
  { name: "Providers", email: SITE.emails.providers },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
        {/* Heading */}
        <FadeUp className="text-center">
          <div className="flex flex-col items-center">
            <SectionLabel>CONTACT</SectionLabel>
            <h1 className="font-serif text-4xl font-normal tracking-[-0.01em] text-ink sm:text-5xl">
              Get in <span className="italic text-brass">touch.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-body sm:text-lg">
              Tell us a little about you and we'll point you to the right team.
            </p>
          </div>
        </FadeUp>

        {/* Form */}
        <FadeUp delay={0.1} className="mt-10 sm:mt-16">
          {submitted ? (
            <div className="flex flex-col items-center rounded-card border border-slateborder bg-surface px-8 py-16 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink">
                <Check className="h-6 w-6 text-brass-light" strokeWidth={2.5} />
              </span>
              <h2 className="mt-6 font-serif text-2xl font-normal text-ink">
                Message sent
              </h2>
              <p className="mt-3 max-w-md text-base text-body">
                Thank you for getting in touch. A member of the Citywide Housing
                Group team will respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className={fieldClass}
                  placeholder="Your full name"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className={fieldClass}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={fieldClass}
                    placeholder="07000 000000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry" className={labelClass}>
                  Enquiry Type
                </label>
                <div className="relative">
                  <select
                    id="enquiry"
                    name="enquiry"
                    defaultValue="General"
                    className={cn(fieldClass, "appearance-none pr-10")}
                  >
                    <option>Property Owner</option>
                    <option>Investor</option>
                    <option>Housing Provider</option>
                    <option>General</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slatenav" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className={cn(fieldClass, "h-auto py-3 resize-y")}
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <Button type="submit" variant="navy">
                  Send Message <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}
        </FadeUp>

        {/* Department grid */}
        <div className="mt-16 sm:mt-24">
          <SectionLabel>DEPARTMENTS</SectionLabel>
          <StaggerContainer className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((dept) => (
              <StaggerItem key={dept.name}>
                <div className="border-t border-navy pt-5">
                  <h3 className="text-base font-extrabold text-navy">
                    {dept.name}
                  </h3>
                  <a
                    href={`mailto:${dept.email}`}
                    className="mt-2 block break-words text-sm font-medium text-brand-blue transition-colors hover:text-navy"
                  >
                    {dept.email}
                  </a>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Phone + address */}
          <FadeUp className="mt-10 sm:mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2">
            <div className="border-t border-navy pt-5">
              <h3 className="text-base font-extrabold text-navy">Phone</h3>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="mt-2 block text-sm font-medium text-brand-blue transition-colors hover:text-navy"
              >
                {SITE.phone}
              </a>
            </div>
            <div className="border-t border-navy pt-5">
              <h3 className="text-base font-extrabold text-navy">Address</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed text-body">
                {SITE.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

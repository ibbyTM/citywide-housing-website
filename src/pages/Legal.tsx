import { FadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SITE } from "@/lib/site";

/**
 * Legal — shared layout for Privacy Policy and Terms pages.
 */
export default function Legal({
  title,
  intro,
}: {
  title: string;
  intro: string;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
        <FadeUp>
          <SectionLabel>LEGAL</SectionLabel>
          <h1 className="font-serif text-3xl font-normal tracking-[-0.01em] text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-body sm:text-lg">{intro}</p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-body">
            <p>
              This page sets out how {SITE.name} operates with regard to{" "}
              {title.toLowerCase()}. For any questions, or to request further
              detail, please contact our team and we will be happy to help.
            </p>
            <div>
              <h2 className="font-serif text-xl font-normal text-ink">Get in touch</h2>
              <p className="mt-3">
                Email{" "}
                <a
                  href={`mailto:${SITE.emails.general}`}
                  className="font-medium text-brand-blue hover:text-navy"
                >
                  {SITE.emails.general}
                </a>{" "}
                or call{" "}
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="font-medium text-brand-blue hover:text-navy"
                >
                  {SITE.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

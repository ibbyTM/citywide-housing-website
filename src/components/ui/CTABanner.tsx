import type { ReactNode } from "react";
import { FadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * CTABanner — dark navy call-to-action band used at the foot of inner pages.
 */
export function CTABanner({
  label,
  title,
  subtitle,
  children,
}: {
  label?: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <div className="flex flex-col items-center">
            {label && <SectionLabel light>{label}</SectionLabel>}
            <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] text-ivory sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-5 text-base leading-relaxed text-ivory/70 sm:mt-6 sm:text-lg">
                {subtitle}
              </p>
            )}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              {children}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

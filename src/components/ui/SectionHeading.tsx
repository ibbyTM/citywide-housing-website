import type { ReactNode } from "react";
import { FadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

/**
 * SectionHeading — SectionLabel + display headline, fading up together.
 * Headline accepts JSX so callers can colour parts blue.
 */
export function SectionHeading({
  label,
  children,
  light = false,
  align = "left",
  className,
}: {
  label: string;
  children: ReactNode;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <FadeUp className={className}>
      <div
        className={cn(
          "flex flex-col",
          align === "center" && "items-center text-center",
        )}
      >
        <SectionLabel light={light}>{label}</SectionLabel>
        <h2
          className={cn(
            "max-w-2xl font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] sm:text-4xl lg:text-5xl",
            light ? "text-ivory" : "text-ink",
          )}
        >
          {children}
        </h2>
      </div>
    </FadeUp>
  );
}

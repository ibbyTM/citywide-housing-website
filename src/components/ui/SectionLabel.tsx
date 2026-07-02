import { cn } from "@/lib/utils";

/**
 * SectionLabel — small uppercase eyebrow with a thin blue left border.
 * Used above every section headline.
 */
export function SectionLabel({
  children,
  light = false,
  className,
}: {
  children: string;
  /** light = on dark backgrounds (white text) */
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mb-4 inline-flex items-center border-l border-brass pl-3 text-[12px] font-medium uppercase tracking-label",
        light ? "text-brass-light" : "text-brass",
        className,
      )}
    >
      {children}
    </span>
  );
}

import { cn } from "@/lib/utils";

/**
 * StatRow — a single stat line for dark hero panels.
 * Large value on the left, muted multi-line label on the right,
 * separated from siblings by a thin white/20% top divider.
 * No cards, no shadows — text only.
 */
export function StatRow({
  value,
  label,
  size = "lg",
  first = false,
}: {
  value: string;
  label: string[];
  /** lg = 64px display number, md = medium bold */
  size?: "lg" | "md";
  first?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-6 py-7",
        !first && "border-t border-ivory/15",
      )}
    >
      <span
        className={cn(
          "font-serif font-normal leading-none tracking-tight text-ivory",
          size === "lg" ? "text-4xl sm:text-6xl" : "text-xl sm:text-3xl",
        )}
      >
        {value}
      </span>
      <span className="text-right text-sm leading-snug text-ivory/60">
        {label.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
    </div>
  );
}

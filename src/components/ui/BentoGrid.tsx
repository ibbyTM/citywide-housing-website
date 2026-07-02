import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * BentoGrid — asymmetric feature grid (aceternity/bento-grid style).
 * Children are <BentoCard> elements that set their own column span.
 */
export function BentoGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <StaggerContainer
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </StaggerContainer>
  );
}

type BentoVariant = "navy" | "white" | "blue";

const variantStyles: Record<
  BentoVariant,
  { card: string; title: string; body: string; border: string }
> = {
  navy: {
    card: "bg-ink",
    title: "text-ivory",
    body: "text-ivory/70",
    border: "border-white/10",
  },
  white: {
    card: "bg-white border border-stone",
    title: "text-ink",
    body: "text-body",
    border: "border-stone",
  },
  blue: {
    card: "bg-brass",
    title: "text-onAccent",
    body: "text-onAccent/80",
    border: "border-ink/15",
  },
};

/**
 * BentoCard — a single tile in the bento grid.
 */
export function BentoCard({
  title,
  description,
  icon: Icon,
  variant = "white",
  className,
}: {
  title: string;
  description?: string;
  icon?: LucideIcon;
  variant?: BentoVariant;
  className?: string;
}) {
  const styles = variantStyles[variant];
  return (
    <StaggerItem className={className}>
      <motion.div
        whileHover={{
          y: -4,
          boxShadow: "0 20px 40px -16px rgba(15,23,42,0.25)",
          transition: { duration: 0.2, ease: "easeOut" },
        }}
        className={cn(
          "flex h-full flex-col rounded-card p-7",
          styles.card,
        )}
      >
        {Icon && (
          <Icon
            className={cn(
              "mb-5 h-6 w-6",
              variant === "white"
                ? "text-brass"
                : variant === "blue"
                  ? "text-onAccent"
                  : "text-brass-light",
            )}
            strokeWidth={1.5}
          />
        )}
        <h3
          className={cn(
            "font-serif text-xl font-normal leading-snug",
            styles.title,
          )}
        >
          {title}
        </h3>
        {description && (
          <p className={cn("mt-3 text-sm leading-relaxed", styles.body)}>
            {description}
          </p>
        )}
      </motion.div>
    </StaggerItem>
  );
}

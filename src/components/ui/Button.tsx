import { Link } from "react-router-dom";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold tracking-tight transition-colors duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 select-none",
  {
    variants: {
      variant: {
        // Accent fill — foreground uses onAccent so it adapts per palette
        blue: "bg-brass text-onAccent hover:bg-brass-light",
        // Solid ink, ivory text (primary on light backgrounds)
        navy: "bg-ink text-ivory hover:bg-brass hover:text-ink",
        // Ink outline (on light backgrounds)
        "navy-outline":
          "border border-ink/40 text-ink bg-transparent hover:bg-ink hover:text-ivory",
        // Solid ivory, ink text (primary on dark backgrounds)
        white: "bg-ivory text-ink hover:bg-brass-light",
        // Ghost ivory border (on dark backgrounds)
        "white-outline":
          "border border-ivory/40 text-ivory bg-transparent hover:border-ivory/70 hover:bg-ivory/[0.06]",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-10 px-5",
      },
    },
    defaultVariants: {
      variant: "blue",
      size: "default",
    },
  },
);

type ButtonProps = VariantProps<typeof button> & {
  children: ReactNode;
  to?: string;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function Button({
  children,
  variant,
  size,
  to,
  href,
  className,
  type = "button",
  onClick,
}: ButtonProps) {
  const classes = cn(button({ variant, size }), className);

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

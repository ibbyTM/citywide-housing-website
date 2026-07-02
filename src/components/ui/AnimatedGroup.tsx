import { Children, type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export type AnimatedGroupVariants = {
  container?: Variants;
  item?: Variants;
};

const defaultContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

/** Premium blur-fade reveal — opacity + blur + slight rise, smooth ease (no bounce). */
const defaultItem: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 16 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

/**
 * AnimatedGroup — orchestrates a staggered, blurred reveal of its children.
 * `trigger="mount"` animates immediately (heroes); `"view"` animates on scroll.
 */
export function AnimatedGroup({
  children,
  className,
  variants,
  trigger = "view",
}: {
  children: ReactNode;
  className?: string;
  variants?: AnimatedGroupVariants;
  trigger?: "mount" | "view";
}) {
  const container = variants?.container ?? defaultContainer;
  const item = variants?.item ?? defaultItem;

  const animationProps =
    trigger === "mount"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, margin: "-80px" },
        };

  return (
    <motion.div className={className} variants={container} {...animationProps}>
      {Children.map(children, (child, i) => (
        <motion.div key={i} variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

export { defaultItem as blurFadeItem, EASE as ANIM_EASE };

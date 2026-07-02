import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "@/lib/motion";

export type ComplianceItem = {
  icon: LucideIcon;
  label: string;
  description: string;
};

/**
 * ComplianceGrid — 3-column grid of compliance standards on a dark background.
 * Each item: thin white/20 top border, blue icon, white label, muted description.
 */
export function ComplianceGrid({ items }: { items: ComplianceItem[] }) {
  return (
    <StaggerContainer className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, label, description }) => (
        <StaggerItem key={label}>
          <motion.div
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="border-t border-ivory/20 pt-6"
          >
            <Icon className="h-6 w-6 text-brass-light" strokeWidth={1.5} />
            <h3 className="mt-5 text-base font-bold text-ivory">{label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/60">
              {description}
            </p>
          </motion.div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

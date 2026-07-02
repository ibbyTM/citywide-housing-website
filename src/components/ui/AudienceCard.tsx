import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

/**
 * AudienceCard — a "who we work with" column.
 * Thin navy top border, blue label, navy headline, grey body, blue CTA link.
 * No card chrome — structural columns only.
 */
export function AudienceCard({
  label,
  headline,
  body,
  ctaLabel,
  to,
}: {
  label: string;
  headline: string;
  body: string;
  ctaLabel: string;
  to: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
      className="flex h-full flex-col border-t border-navy pt-8"
    >
      <span className="text-[12px] font-semibold uppercase tracking-label text-brand-blue">
        {label}
      </span>
      <h3 className="mt-4 font-serif text-xl font-normal leading-snug text-ink sm:text-2xl">
        {headline}
      </h3>
      <p className="mt-4 flex-1 text-base leading-relaxed text-body">{body}</p>
      <Link
        to={to}
        className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-navy"
      >
        {ctaLabel}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}

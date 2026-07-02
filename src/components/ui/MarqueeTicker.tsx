import { Marquee } from "@/components/ui/Marquee";

const PHRASES = [
  "SECURE INCOME",
  "SOCIAL IMPACT",
  "PROPERTIES WITH PURPOSE",
  "SUPPORTED HOUSING SPECIALISTS",
  "DECENT HOMES STANDARD",
  "GOVERNANCE & COMPLIANCE",
  "SUPPORTED HOUSING ACT 2023",
];

/**
 * MarqueeTicker — ivory band, 56px tall, ink ticker text with brass separators.
 * Continuous scroll, pauses on hover.
 */
export function MarqueeTicker() {
  return (
    <div className="flex h-14 items-center border-y border-stone bg-ivory">
      <Marquee pauseOnHover className="py-0 [--duration:32s] [--gap:2rem]">
        {PHRASES.map((phrase) => (
          <span
            key={phrase}
            className="flex items-center gap-8 text-sm font-medium uppercase tracking-label text-ink/80"
          >
            {phrase}
            <span className="text-brass">•</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

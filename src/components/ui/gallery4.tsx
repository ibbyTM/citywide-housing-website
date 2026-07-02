import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";

export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface Gallery4Props {
  label?: string;
  title?: string;
  description?: string;
  items: Gallery4Item[];
  /** "dark" = ivory header on a dark bg; "light" = ink header on a light bg */
  tone?: "dark" | "light";
}

function CardLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * Gallery4 — horizontal, scroll-snapping carousel of image cards with
 * arrow controls. Re-skinned to the moneyed palette (ink / ivory / brass).
 * API matches the 21st.dev component: { title, description, items }.
 */
export function Gallery4({
  label = "Where we work",
  title = "Projects",
  description,
  items,
  tone = "dark",
}: Gallery4Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const light = tone === "dark"; // SectionLabel "light" variant on dark bg
  const titleColor = tone === "dark" ? "text-ivory" : "text-ink";
  const descColor = tone === "dark" ? "text-ivory/60" : "text-body";
  const arrowBase =
    tone === "dark"
      ? "border-ivory/25 text-ivory"
      : "border-ink/25 text-ink";

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          {label && <SectionLabel light={light}>{label}</SectionLabel>}
          <h2
            className={`font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] sm:text-4xl lg:text-5xl ${titleColor}`}
          >
            {title}
          </h2>
          {description && (
            <p className={`mt-5 text-base leading-relaxed ${descColor}`}>
              {description}
            </p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollByCard(-1)}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors hover:border-brass hover:text-brass ${arrowBase}`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollByCard(1)}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors hover:border-brass hover:text-brass ${arrowBase}`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <div
            key={item.id}
            data-card
            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
          >
            <CardLink
              href={item.href}
              className="group relative block h-[22rem] overflow-hidden rounded-card sm:h-[26rem]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ filter: "brightness(0.9) saturate(0.92)" }}
              />
              {/* scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              {/* content */}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-serif text-xl font-normal text-ivory sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brass-light">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </CardLink>
          </div>
        ))}
      </div>
    </div>
  );
}

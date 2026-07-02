import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: LucideIcon;
  relatedIds: number[];
  status?: "completed" | "in-progress" | "pending";
  energy?: number;
}

/**
 * RadialOrbitalTimeline — interactive orbit of nodes that auto-rotates and
 * expands a detail card on click. Re-skinned to the moneyed palette
 * (ink / ivory / brass) with calm motion. API matches the 21st.dev component:
 * pass `timelineData` with id, title, date, content, category, icon, relatedIds.
 */
export default function RadialOrbitalTimeline({
  timelineData,
}: {
  timelineData: TimelineItem[];
}) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [radius, setRadius] = useState(220);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const autoRotate = expandedId === null && inView;
  const isMobile = dims.w > 0 && dims.w < 640;

  // Measure container + responsive orbit radius
  useEffect(() => {
    const measure = () => {
      const el = containerRef.current;
      if (!el) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      setDims({ w, h });
      setRadius(Math.max(88, Math.min(240, Math.min(w, h) / 2 - 100)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Only animate while on screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Slow auto-rotation
  useEffect(() => {
    if (!autoRotate) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setRotation((r) => (r + dt * 0.005) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoRotate]);

  const total = timelineData.length;
  const positions = timelineData.map((item, i) => {
    const angle = ((i / total) * 360 + rotation - 90) * (Math.PI / 180);
    return { item, x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
  });

  const activeItem = timelineData.find((t) => t.id === expandedId) ?? null;
  const relatedIds = activeItem?.relatedIds ?? [];
  const activePos = positions.find((p) => p.item.id === expandedId) ?? null;

  return (
    <div
      ref={containerRef}
      className="relative mx-auto h-[560px] w-full max-w-3xl sm:h-[660px]"
      onClick={() => setExpandedId(null)}
    >
      {/* Orbit guide rings */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory/10"
        style={{ width: radius * 2, height: radius * 2 }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory/[0.04]"
        style={{ width: radius * 2 + 64, height: radius * 2 + 64 }}
      />

      {/* Connection lines from active node to its related nodes */}
      {activePos && dims.w > 0 && (
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full">
          {relatedIds.map((rid) => {
            const rp = positions.find((q) => q.item.id === rid);
            if (!rp) return null;
            return (
              <line
                key={`${activePos.item.id}-${rid}`}
                x1={dims.w / 2 + activePos.x}
                y1={dims.h / 2 + activePos.y}
                x2={dims.w / 2 + rp.x}
                y2={dims.h / 2 + rp.y}
                className="stroke-brass"
                strokeWidth={1}
                strokeOpacity={0.5}
              />
            );
          })}
        </svg>
      )}

      {/* Center hub */}
      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="relative grid h-16 w-16 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full border border-brass/30 [animation-duration:3.5s]" />
          <span className="absolute inset-2 rounded-full border border-ivory/10" />
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brass to-brass/50 shadow-lg shadow-brass/20">
            <span className="h-2.5 w-2.5 bg-ink" />
          </span>
        </div>
      </div>

      {/* Nodes */}
      {positions.map(({ item, x, y }) => {
        const Icon = item.icon;
        const isActive = item.id === expandedId;
        const isRelated = relatedIds.includes(item.id);
        return (
          <div
            key={item.id}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%,-50%) translate(${x}px, ${y}px)`,
              zIndex: isActive ? 40 : 25,
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setExpandedId(isActive ? null : item.id);
              }}
              className="group flex flex-col items-center"
            >
              <span
                className={cn(
                  "grid place-items-center rounded-full border transition-all duration-300",
                  isActive
                    ? "h-14 w-14 scale-110 border-brass bg-brass text-onAccent shadow-lg shadow-brass/30"
                    : isRelated
                      ? "h-12 w-12 border-brass-light/70 bg-ink text-brass-light"
                      : "h-12 w-12 border-ivory/25 bg-ink/80 text-ivory/80 group-hover:border-brass/60 group-hover:text-brass-light",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <span
                className={cn(
                  "mt-2 max-w-[88px] whitespace-normal text-center text-[10px] font-medium uppercase leading-tight tracking-label transition-colors sm:max-w-none sm:whitespace-nowrap",
                  isActive ? "text-ivory" : "text-ivory/50",
                )}
              >
                {item.title}
              </span>
            </button>
          </div>
        );
      })}

      {/* Detail card — anchored to the node on desktop, centered modal on mobile */}
      {activeItem &&
        activePos &&
        (() => {
          const below = activePos.y <= 0;
          const style: CSSProperties = isMobile
            ? { left: "50%", top: "50%", transform: "translate(-50%,-50%)" }
            : {
                left: `calc(50% + ${activePos.x}px)`,
                top: `calc(50% + ${activePos.y}px)`,
                transform: `translate(-50%, ${below ? "40px" : "calc(-100% - 40px)"})`,
              };
          return (
            <div
              style={style}
              onClick={(e) => e.stopPropagation()}
              className="absolute z-50 w-64 max-w-[82vw] rounded-card border border-brass/30 bg-ink/95 p-4 text-left shadow-2xl shadow-black/50 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium uppercase tracking-label text-brass">
                  {activeItem.category}
                </span>
                <span className="ml-auto text-[10px] text-ivory/40">
                  {activeItem.date}
                </span>
              </div>
              <h4 className="mt-2 font-serif text-lg font-normal text-ivory">
                {activeItem.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-ivory/65">
                {activeItem.content}
              </p>
              {typeof activeItem.energy === "number" && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-label text-ivory/40">
                    <span>Progress</span>
                    <span>{activeItem.energy}%</span>
                  </div>
                  <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-ivory/10">
                    <div
                      className="h-full bg-gradient-to-r from-brass/70 to-brass"
                      style={{ width: `${activeItem.energy}%` }}
                    />
                  </div>
                </div>
              )}
              {activeItem.relatedIds.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeItem.relatedIds.map((rid) => {
                    const r = timelineData.find((t) => t.id === rid);
                    if (!r) return null;
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedId(rid);
                        }}
                        className="rounded-full border border-ivory/15 px-2 py-0.5 text-[10px] text-ivory/60 transition-colors hover:border-brass/50 hover:text-brass-light"
                      >
                        {r.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}
    </div>
  );
}

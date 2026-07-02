import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * PaletteSwitcher — preview-only control to flip the site between colour
 * palettes. Writes `data-palette` on <html> and persists to localStorage.
 * Remove this component (and its mount in App.tsx) before final launch.
 */

type PaletteId = "brass" | "zoopro" | "navy";

const OPTIONS: { id: PaletteId; label: string; swatch: string }[] = [
  { id: "brass", label: "Brass", swatch: "#A98B5D" },
  { id: "zoopro", label: "Zoopro", swatch: "#2E62FF" },
  { id: "navy", label: "Navy", swatch: "#40567F" },
];

function currentPalette(): PaletteId {
  const p = document.documentElement.dataset.palette;
  return p === "zoopro" || p === "navy" ? p : "brass";
}

export function PaletteSwitcher() {
  const [active, setActive] = useState<PaletteId>(() =>
    typeof document !== "undefined" ? currentPalette() : "brass",
  );

  const choose = (id: PaletteId) => {
    document.documentElement.dataset.palette = id;
    try {
      localStorage.setItem("chg-palette", id);
    } catch {
      /* ignore */
    }
    setActive(id);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-1 rounded-full border border-stone bg-white/80 p-1 shadow-lg shadow-ink/10 backdrop-blur-md">
      <span className="px-2 text-[10px] font-semibold uppercase tracking-label text-body">
        Palette
      </span>
      {OPTIONS.map((opt) => {
        const isActive = active === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => choose(opt.id)}
            aria-pressed={isActive}
            title={opt.label}
            className={cn(
              "flex items-center gap-1.5 rounded-full py-1.5 pl-1.5 pr-2.5 text-xs font-medium transition-colors",
              isActive
                ? "bg-ink text-ivory"
                : "text-body hover:bg-stone/50",
            )}
          >
            <span
              className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
              style={{ backgroundColor: opt.swatch }}
            />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

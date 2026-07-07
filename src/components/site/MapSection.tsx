import { useEffect, useState } from "react";
import { TRIPS } from "@/data/trips";
import worldMap from "@/assets/dotted-world-map.png";

const MARKERS = [
  { slug: "barcelona",  x: 49, y: 40, next: true  },
  { slug: "porto",      x: 46, y: 42, next: true  },
  { slug: "copenhagen", x: 52, y: 30, next: true  },
  { slug: "marrakech",  x: 47, y: 46, next: false },
  { slug: "tokyo",      x: 84, y: 42, next: true  },
  { slug: "chicago",    x: 22, y: 40, next: false },
  { slug: "brasilia",   x: 32, y: 68, next: true  },
  { slug: "mexico",     x: 19, y: 50, next: false },
];

const MSG =
  "EXPLORE THE WORLD'S ARCHITECTURE · DARE TO LIVE A DIFFERENT EXPERIENCE · YOU SEE THE WORLD DIFFERENTLY · ARCHITECTURE IS TO BE EXPERIENCED";
const FOOT =
  "· TRIPS DESIGNED BY ARCHITECTS FOR ARCHITECTS · THE WORLD IS NOT JUST TO BE VISITED; IT IS TO BE UNDERSTOOD, LIVED, AND ENVISIONED ·";

export function MapSection() {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const current = pinned ?? hover;
  const active = current ? TRIPS.find((t) => t.slug === current) : null;
  const activeMarker = current ? MARKERS.find((m) => m.slug === current) : null;

  useEffect(() => {
    if (!pinned) return;
    const onDocClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (!el.closest("[data-map-marker]") && !el.closest("[data-map-popup]")) {
        setPinned(null);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPinned(null);
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  return (
    <section className="border-t border-[var(--ink)]">
      <div className="bg-[var(--paper)] text-[var(--ink)] border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="pl-3 md:pl-4 whitespace-nowrap uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          {MSG} · {MSG}
        </div>
      </div>

      <div
        className="relative w-full aspect-[16/8] md:aspect-[16/7] bg-[var(--paper)] border-b border-[var(--ink)] bg-no-repeat bg-center bg-contain"
        style={{ backgroundImage: `url(${worldMap})` }}
      >
        {MARKERS.map((m) => {
          const trip = TRIPS.find((t) => t.slug === m.slug)!;
          const isActive = current === m.slug;
          return (
            <button
              key={m.slug}
              data-map-marker
              onMouseEnter={() => setHover(m.slug)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(m.slug)}
              onBlur={() => setHover(null)}
              onClick={(e) => {
                e.stopPropagation();
                setPinned((p) => (p === m.slug ? null : m.slug));
              }}
              aria-label={trip.destination}
              aria-pressed={pinned === m.slug}
              className={
                "absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 md:w-7 md:h-7 rounded-full transition-transform duration-200 hover:scale-125 focus:scale-125 outline-none ring-offset-2 ring-offset-[var(--paper)] " +
                (m.next ? "bg-[var(--coral)]" : "bg-neutral-500") +
                (isActive ? " scale-125 ring-2 ring-[var(--ink)]" : "")
              }
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
            />
          );
        })}


        {active && activeMarker && (
          <div
            data-map-popup
            className="absolute z-10 w-56 border border-[var(--ink)] bg-[var(--paper)] shadow-[6px_6px_0_0_var(--ink)]"
            style={{
              left: `min(calc(${activeMarker.x}% + 16px), calc(100% - 240px))`,
              top:  `min(calc(${activeMarker.y}% + 16px), calc(100% - 220px))`,
            }}
          >
            <div className="aspect-[4/3] overflow-hidden border-b border-[var(--ink)]">
              <img src={active.image} alt={active.destination} width={400} height={300} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 relative">
              <div className="text-sm uppercase font-bold tracking-[0.05em]">{active.destination}</div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
                {active.month} · {active.dates}
              </div>
              <div className="text-[11px] font-semibold mt-1">{active.price}</div>
              {pinned === activeMarker.slug && (
                <button
                  aria-label="Close"
                  onClick={(e) => { e.stopPropagation(); setPinned(null); }}
                  className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] text-xs leading-none"
                >×</button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="bg-[var(--paper)] text-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="pl-3 md:pl-4 whitespace-nowrap uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          {FOOT} {FOOT}
        </div>
      </div>
    </section>
  );
}
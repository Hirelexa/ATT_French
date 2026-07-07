import { useState } from "react";
import { TRIPS } from "@/data/trips";
import worldMap from "@/assets/dotted-world-map-reference.png.asset.json";

const MARKERS = [
  { slug: "barcelona-uia",     x: 47.5, y: 34, next: false },
  { slug: "south-france",      x: 48.5, y: 33, next: true  },
  { slug: "finland",           x: 52,   y: 23, next: true  },
  { slug: "morocco",           x: 46,   y: 40, next: false },
  { slug: "china",             x: 74,   y: 37, next: true  },
  { slug: "japan",             x: 83,   y: 37, next: false },
  { slug: "chicago",           x: 22,   y: 35, next: true  },
  { slug: "brazil-nye",        x: 31,   y: 63, next: false },
  { slug: "seattle-vancouver", x: 16,   y: 31, next: false },
  { slug: "andalusia",         x: 46.5, y: 36, next: false },
  { slug: "milan-salone",      x: 49.5, y: 32, next: false },
  { slug: "venice-2025",       x: 50.5, y: 32, next: false },
];

const MSG =
  "EXPLORE THE WORLD'S ARCHITECTURE · DARE TO LIVE A DIFFERENT EXPERIENCE · YOU SEE THE WORLD DIFFERENTLY · ARCHITECTURE IS TO BE EXPERIENCED";
const FOOT =
  "· TRIPS DESIGNED BY ARCHITECTS FOR ARCHITECTS · THE WORLD IS NOT JUST TO BE VISITED; IT IS TO BE UNDERSTOOD, LIVED, AND ENVISIONED ·";

export function MapSection() {
  const [hover, setHover] = useState<string | null>(null);
  const active = hover ? TRIPS.find((t) => t.slug === hover) : null;
  const activeMarker = hover ? MARKERS.find((m) => m.slug === hover) : null;

  return (
    <section className="border-t border-[var(--ink)]">
      <div className="bg-[var(--paper)] text-[var(--ink)] border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="pl-3 md:pl-4 whitespace-nowrap uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          {MSG} · {MSG}
        </div>
      </div>

      <div
        className="relative w-full aspect-[16/10] bg-white border-b border-[var(--ink)] bg-no-repeat bg-center bg-cover"
        style={{ backgroundImage: `url(${worldMap.url})` }}
      >
        {MARKERS.map((m) => {
          const trip = TRIPS.find((t) => t.slug === m.slug)!;
          return (
            <button
              key={m.slug}
              onMouseEnter={() => setHover(m.slug)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(m.slug)}
              onBlur={() => setHover(null)}
              aria-label={trip.destination}
              className={
                "absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-transform duration-200 hover:scale-105 focus:scale-105 outline-none " +
                (m.next ? "bg-[var(--coral)]" : "bg-neutral-500")
              }
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
            />
          );
        })}


        {active && activeMarker && (
          <div
            className="pointer-events-none absolute z-10 w-56 border border-[var(--ink)] bg-[var(--paper)] shadow-[6px_6px_0_0_var(--ink)]"
            style={{
              left: `min(calc(${activeMarker.x}% + 16px), calc(100% - 240px))`,
              top:  `min(calc(${activeMarker.y}% + 16px), calc(100% - 220px))`,
            }}
          >
            <div className="aspect-[4/3] overflow-hidden border-b border-[var(--ink)]">
              <img src={active.image} alt={active.destination} width={400} height={300} className="w-full h-full object-cover" />
            </div>
            <div className="p-3">
              <div className="text-sm uppercase font-bold tracking-[0.05em]">{active.destination}</div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
                {active.month} · {active.dates}
              </div>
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
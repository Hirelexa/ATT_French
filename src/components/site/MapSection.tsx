import { useState } from "react";
import { TRIPS } from "@/data/trips";
import worldMap from "@/assets/world-map-clean.png";

const MARKERS = [
  { slug: "barcelona-uia",     x: 48.8, y: 31.2, next: true  },
  { slug: "south-france",      x: 51.2, y: 26.4, next: true  },
  { slug: "finland",           x: 55.9, y: 17.7, next: true  },
  { slug: "china",             x: 79.0, y: 28.8, next: true  },
  { slug: "japan",             x: 85.0, y: 31.2, next: true  },
  { slug: "chicago",           x: 27.4, y: 33.5, next: true  },
  { slug: "seattle-vancouver", x: 27.4, y: 44.8, next: true  },
  { slug: "brazil-nye",        x: 37.6, y: 66.0, next: false },
  { slug: "morocco",           x: 46.3, y: 42.5, next: false },
  { slug: "andalusia",         x: 55.9, y: 66.1, next: false },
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
        style={{ backgroundImage: `url(${worldMap})` }}
      >
        {MARKERS.map((m) => {
          const trip = TRIPS.find((t) => t.slug === m.slug)!;
          const dotColor = m.next
            ? "bg-[#FF7A66]"
            : "bg-[#9CA3AF]";
          return (
            <button
              key={m.slug}
              onMouseEnter={() => setHover(m.slug)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(m.slug)}
              onBlur={() => setHover(null)}
              aria-label={trip.destination}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full ${dotColor} cursor-pointer outline-none hover:scale-110 transition-transform`}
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
import { useState } from "react";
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
        className="relative w-full aspect-[16/8] md:aspect-[16/7] bg-[var(--paper)] border-b border-[var(--ink)] bg-no-repeat bg-center bg-contain"
        style={{ backgroundImage: `url(${worldMap})` }}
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
                "absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 md:w-7 md:h-7 rounded-full transition-transform duration-200 hover:scale-125 focus:scale-125 outline-none " +
                (m.next ? "bg-[var(--coral)]" : "bg-neutral-500")
              }
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
            />
          );
        })}

        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "22%", top: "48%" }}>
          <div className="bg-[var(--ink)] text-[var(--paper)] px-6 md:px-10 py-2 text-[10px] md:text-[12px] tracking-[0.24em] font-bold uppercase">MONTH</div>
        </div>
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "20%", top: "64%" }}>
          <div className="bg-[var(--ink)] text-[var(--paper)] px-6 md:px-10 py-2 text-[10px] md:text-[12px] tracking-[0.24em] font-bold uppercase">DESTINATION</div>
        </div>
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "72%", top: "28%" }}>
          <div className="bg-[var(--ink)] text-[var(--paper)] px-6 md:px-10 py-2 text-[10px] md:text-[12px] tracking-[0.24em] font-bold uppercase">MONTH</div>
        </div>
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "70%", top: "56%" }}>
          <div className="bg-[var(--ink)] text-[var(--paper)] px-6 md:px-10 py-2 text-[10px] md:text-[12px] tracking-[0.24em] font-bold uppercase">DESTINATION</div>
        </div>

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
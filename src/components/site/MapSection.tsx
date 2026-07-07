import { useState } from "react";
import { TRIPS } from "@/data/trips";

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
      <div className="bg-[var(--coral)] text-[var(--paper)] border-b border-[var(--ink)] overflow-hidden">
        <div className="marquee-track py-2 text-[11px] tracking-[0.22em] uppercase">
          <span>{MSG}</span>
          <span aria-hidden>{MSG}</span>
          <span aria-hidden>{MSG}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] border-b border-[var(--ink)]">
        <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--ink)]">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">Destinations</div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] tracking-tight">
            Explore the<br/>world's architecture
          </h2>
          <div className="mt-6 flex flex-col gap-2 text-[11px] tracking-[0.22em] uppercase">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[var(--coral)] border border-[var(--ink)]" />
              Next departures
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-neutral-400 border border-[var(--ink)]" />
              Popular destinations
            </div>
          </div>
        </div>

        <div className="relative aspect-[16/9] lg:w-[900px] lg:aspect-auto lg:h-[520px] dot-bg">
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
                  "absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border border-[var(--ink)] transition-transform duration-200 hover:scale-150 focus:scale-150 outline-none " +
                  (m.next ? "bg-[var(--coral)]" : "bg-neutral-400")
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
      </div>

      <div className="border-t border-[var(--ink)] px-6 md:px-10 py-4 text-[11px] tracking-[0.22em] uppercase font-bold text-center">
        {FOOT}
      </div>
    </section>
  );
}
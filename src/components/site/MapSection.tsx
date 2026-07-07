import { useState } from "react";
import { TRIPS } from "@/data/trips";
import worldMap from "@/assets/dotted-world-map-reference.png.asset.json";

const MONTHLY_SLUGS = [
  "brazil-nye",
  "japan",
  "andalusia",
  "milan-salone",
  "venice-2025",
  "barcelona-uia",
  "chicago",
  "seattle-vancouver",
  "finland",
  "china",
  "south-france",
  "morocco",
];

const MAP_TRIPS = TRIPS.filter((t) => t.map && MONTHLY_SLUGS.includes(t.slug));

const MSG =
  "EXPLORE THE WORLD'S ARCHITECTURE · DARE TO LIVE A DIFFERENT EXPERIENCE · YOU SEE THE WORLD DIFFERENTLY · ARCHITECTURE IS TO BE EXPERIENCED";
const FOOT =
  "· TRIPS DESIGNED BY ARCHITECTS FOR ARCHITECTS · THE WORLD IS NOT JUST TO BE VISITED; IT IS TO BE UNDERSTOOD, LIVED, AND ENVISIONED ·";

export function MapSection() {
  const [hover, setHover] = useState<string | null>(null);
  const active = hover ? MAP_TRIPS.find((t) => t.slug === hover) : null;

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
        {MAP_TRIPS.map((trip) => {
          const isUpcoming = trip.status === "Open";
          return (
            <button
              key={trip.slug}
              onMouseEnter={() => setHover(trip.slug)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(trip.slug)}
              onBlur={() => setHover(null)}
              aria-label={trip.destination}
              className={
                "absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-transform duration-200 hover:scale-105 focus:scale-105 outline-none " +
                (isUpcoming ? "bg-[var(--coral)]" : "bg-neutral-500")
              }
              style={{ left: `${trip.map!.x}%`, top: `${trip.map!.y}%` }}
            />
          );
        })}

        {active && (
          <div
            className="pointer-events-none absolute z-10 w-56 border border-[var(--ink)] bg-[var(--paper)] shadow-[6px_6px_0_0_var(--ink)]"
            style={{
              left: `min(calc(${active.map!.x}% + 16px), calc(100% - 240px))`,
              top:  `min(calc(${active.map!.y}% + 16px), calc(100% - 220px))`,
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
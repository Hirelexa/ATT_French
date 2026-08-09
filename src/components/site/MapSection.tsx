import { Link } from "@tanstack/react-router";
import worldMap from "@/assets/dotted-world-map.png";
import { useMapHighlight } from "./MapHighlightContext";
import type { Trip } from "./TripCard";

type PlottedTrip = Trip & { map: { x: number; y: number } };

const MSG =
  "DARE TO LIVE A DIFFERENT EXPERIENCE · YOU SEE THE WORLD DIFFERENTLY · ARCHITECTURE IS TO BE EXPERIENCED · EXPLORE THE WORLD'S ARCHITECTURE";
const FOOT =
  "· TRIPS DESIGNED BY ARCHITECTS FOR ARCHITECTS · THE WORLD IS NOT JUST TO BE VISITED; IT IS TO BE UNDERSTOOD, LIVED, AND ENVISIONED ·";

export function MapSection({
  trips,
  topMarquee,
  bottomMarquee,
}: {
  trips: Trip[];
  topMarquee?: string;
  bottomMarquee?: string;
}) {
  const { hovered, setHovered } = useMapHighlight();
  const top = topMarquee || MSG;
  const bottom = bottomMarquee || FOOT;

  // trip.map is computed by the API layer (fetchTrips → toTrip) from the trip's
  // live country/city/continent via countryToMapPosition — never hardcoded here,
  // so newly created trips plot on the map automatically.
  const MAP_TRIPS = trips.filter((t): t is PlottedTrip => !!t.map);
  const active = hovered ? MAP_TRIPS.find((t) => t.slug === hovered) : null;

  return (
    <section className="border-t border-[var(--ink)]">
      <div className="bg-[var(--paper)] text-[var(--ink)] border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="marquee-track pl-3 md:pl-4 uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          <span>{top} · </span>
          <span aria-hidden>{top} · </span>
        </div>
      </div>

      <div
        className="relative w-full aspect-[16/10] bg-white border-b border-[var(--ink)] bg-no-repeat bg-center bg-cover"
        style={{ backgroundImage: `url(${worldMap})` }}
      >
        {MAP_TRIPS.map((trip) => {
          const isUpcoming = trip.status === "Open";
          const isActive = hovered === trip.slug;
          return (
            <Link
              key={trip.slug}
              to="/trips/$slug"
              params={{ slug: trip.slug }}
              onMouseEnter={() => setHovered(trip.slug)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(trip.slug)}
              onBlur={() => setHovered(null)}
              aria-label={trip.destination}
              className={
                "absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 outline-none ring-offset-2 " +
                (isActive
                  ? "w-3.5 h-3.5 md:w-4 md:h-4 ring-2 ring-[var(--ink)] scale-110"
                  : "w-2.5 h-2.5 md:w-3 md:h-3 hover:scale-105 focus:scale-105") +
                " " +
                (isUpcoming ? "bg-[var(--coral)]" : "bg-neutral-500")
              }
              style={{ left: `${trip.map.x}%`, top: `${trip.map.y}%` }}
            />
          );
        })}

        {active && (
          <div
            className="pointer-events-none absolute z-10 w-56 border border-[var(--ink)] bg-[var(--paper)] shadow-[6px_6px_0_0_var(--ink)]"
            style={{
              left: `min(calc(${active.map.x}% + 16px), calc(100% - 256px))`,
              top:  `min(calc(${active.map.y}% + 16px), calc(100% - 296px))`,
            }}
          >
            <div
              className={
                "flex items-center justify-between px-3 py-1.5 text-[10px] tracking-[0.22em] uppercase text-[var(--paper)] " +
                (active.status === "Open" ? "bg-[var(--coral)]" : "bg-neutral-500")
              }
            >
              <span>{active.status ?? active.month}</span>
            </div>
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
        <div className="marquee-track pl-3 md:pl-4 uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          <span>{bottom} </span>
          <span aria-hidden>{bottom} </span>
        </div>
      </div>
    </section>
  );
}
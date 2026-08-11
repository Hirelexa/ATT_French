import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { WorldMap } from "@/components/ui/world-map";
import { useMapHighlight } from "./MapHighlightContext";
import { getTripLatLng, latLngToMapPercent, type LatLng } from "@/lib/mapCoordinates";
import type { Trip } from "./TripCard";

const MSG =
  "DARE TO LIVE A DIFFERENT EXPERIENCE · YOU SEE THE WORLD DIFFERENTLY · ARCHITECTURE IS TO BE EXPERIENCED · EXPLORE THE WORLD'S ARCHITECTURE";
const FOOT =
  "· TRIPS DESIGNED BY ARCHITECTS FOR ARCHITECTS · THE WORLD IS NOT JUST TO BE VISITED; IT IS TO BE UNDERSTOOD, LIVED, AND ENVISIONED ·";

type TripWithCoords = Trip & {
  coords: LatLng;
  percent: { x: number; y: number };
};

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

  // Dynamically resolve coordinates for all trips
  const plottedTrips = useMemo<TripWithCoords[]>(() => {
    return trips
      .map((t) => {
        const coords = getTripLatLng(t);
        if (!coords) return null;
        const percent = latLngToMapPercent(coords.lat, coords.lng);
        return {
          ...t,
          coords,
          percent,
        };
      })
      .filter((t): t is TripWithCoords => t !== null);
  }, [trips]);

  // Currently active/hovered trip
  const active = hovered ? plottedTrips.find((t) => t.slug === hovered) : null;

  return (
    <section className="border-t border-[var(--ink)]">
      {/* Top marquee header */}
      <div className="bg-[var(--paper)] text-[var(--ink)] border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="marquee-track pl-3 md:pl-4 uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          <span>{top} · </span>
          <span aria-hidden>{top} · </span>
        </div>
      </div>

      {/* World Map interactive canvas (clean dotted map without connecting lines) */}
      <div className="relative w-full border-b border-[var(--ink)] bg-[var(--paper)]">
        <WorldMap
          dots={[]}
          lineColor="#f05d3b"
          theme="light"
          className="border-none"
        >
          {/* Overlay all dynamic orange trip pins */}
          <div className="absolute inset-0 pointer-events-auto">
            {plottedTrips.map((trip) => {
              const isUpcoming = trip.status === "Open";
              const isActive = hovered === trip.slug;

              return (
                <div
                  key={trip.slug}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{
                    left: `${trip.percent.x}%`,
                    top: `${trip.percent.y}%`,
                  }}
                >
                  <Link
                    to="/trips/$slug"
                    params={{ slug: trip.slug }}
                    onMouseEnter={() => setHovered(trip.slug)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(trip.slug)}
                    onBlur={() => setHovered(null)}
                    aria-label={`${trip.destination} - ${trip.month} ${trip.dates}`}
                    className="group relative flex items-center justify-center cursor-pointer outline-none p-2"
                  >
                    {/* Animated Orange Pulsing Halo */}
                    <span
                      className={`absolute rounded-full transition-all duration-300 pointer-events-none ${
                        isActive
                          ? "w-8 h-8 bg-[var(--coral)]/35 animate-ping"
                          : "w-5 h-5 bg-[var(--coral)]/20 group-hover:w-7 group-hover:h-7 group-hover:bg-[var(--coral)]/30"
                      }`}
                    />

                    {/* Central Orange Dot */}
                    <span
                      className={`relative rounded-full transition-all duration-200 block shadow-sm ${
                        isActive
                          ? "w-4 h-4 bg-[var(--coral)] ring-2 ring-[var(--ink)] scale-125 z-20"
                          : isUpcoming
                          ? "w-3 h-3 bg-[var(--coral)] group-hover:scale-125 ring-1 ring-white"
                          : "w-2.5 h-2.5 bg-[#ea580c] group-hover:scale-125 ring-1 ring-white"
                      }`}
                    />

                    {/* Destination name badge on active/hover */}
                    {isActive && (
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 bg-[var(--ink)] text-white text-[9px] font-bold uppercase tracking-wider rounded pointer-events-none z-30 shadow">
                        {trip.destination}
                      </span>
                    )}
                  </Link>
                </div>
              );
            })}

            {/* Hovered Trip Preview Card */}
            <AnimatePresence>
              {active && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="pointer-events-none absolute z-40 w-60 sm:w-64 border border-[var(--ink)] bg-[var(--paper)] shadow-[6px_6px_0_0_var(--ink)]"
                  style={{
                    left: `min(max(12px, calc(${active.percent.x}% + 14px)), calc(100% - 270px))`,
                    top: `min(max(12px, calc(${active.percent.y}% + 14px)), calc(100% - 310px))`,
                  }}
                >
                  <div
                    className={`flex items-center justify-between px-3 py-1.5 text-[10px] tracking-[0.22em] uppercase font-bold text-white ${
                      active.status === "Open"
                        ? "bg-[var(--coral)]"
                        : active.status === "Sold out"
                        ? "bg-neutral-800"
                        : "bg-[#c2410c]"
                    }`}
                  >
                    <span>{active.status ?? active.month}</span>
                    <span>{active.month}</span>
                  </div>

                  <div className="aspect-[4/3] overflow-hidden border-b border-[var(--ink)] bg-neutral-100">
                    <img
                      src={active.image}
                      alt={active.destination}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-3 bg-[var(--paper)]">
                    <div className="text-sm uppercase font-bold tracking-[0.05em] text-[var(--ink)] line-clamp-1">
                      {active.destination}
                    </div>
                    <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--muted-foreground)] mt-1 line-clamp-1">
                      {active.dates}
                    </div>
                    {active.price && active.price !== "On request" && (
                      <div className="mt-2 pt-2 border-t border-[var(--ink)]/15 flex items-center justify-between text-[11px] font-bold text-[var(--coral)]">
                        <span>PRICE</span>
                        <span>{active.price}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </WorldMap>
      </div>

      {/* Bottom marquee footer */}
      <div className="bg-[var(--paper)] text-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="marquee-track pl-3 md:pl-4 uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          <span>{bottom} </span>
          <span aria-hidden>{bottom} </span>
        </div>
      </div>
    </section>
  );
}
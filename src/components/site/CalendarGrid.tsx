import { Link } from "@tanstack/react-router";
import { TRIPS } from "@/data/trips";
import { useMapHighlight } from "./MapHighlightContext";
import type { Trip } from "./TripCard";

const MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const MONTH_TO_SLUG: Record<string, string> = {
  JAN: "brazil-nye",
  FEB: "japan",
  MAR: "andalusia",
  APR: "milan-salone",
  MAY: "venice-2025",
  JUN: "barcelona-uia",
  JUL: "chicago",
  AUG: "seattle-vancouver",
  SEP: "finland",
  OCT: "china",
  NOV: "south-france",
  DEC: "morocco",
};

const TOP =
  "PLAN YOUR YEAR OF ARCHITECTURE TOURS · BOOK YOUR SPOT NOW · START DISCOVERING · PLAN YOUR YEAR OF ARCHITECTURE TOURS · BOOK YOUR SPOT NOW ·";

const PROPOSED_SLUGS = [
  "venice-2024",
  "milan-2024",
  "oslo",
  "qatar-emirates",
  "venice-workshop",
  "copenhagen-study",
];

const PROPOSED_GROUPS = [
  PROPOSED_SLUGS.slice(0, 3),
  PROPOSED_SLUGS.slice(3, 6),
];

function SpotlightCard({
  trip,
  delay,
  className = "",
}: {
  trip: Trip;
  delay: number;
  className?: string;
}) {
  return (
    <Link
      to="/trips/$slug"
      params={{ slug: trip.slug }}
      style={{ animationDelay: `${delay}ms` }}
      className={
        "group relative block overflow-hidden border-[var(--ink)] animate-fade-in " + className
      }
    >
      <img
        src={trip.image}
        alt={trip.destination}
        loading="lazy"
        width={800}
        height={1000}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent transition-colors duration-500" />
      <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 text-[var(--paper)]">
        <span className="text-[10px] tracking-[0.22em] uppercase opacity-80">{trip.country}</span>
        <h3 className="text-lg md:text-xl font-bold uppercase leading-tight tracking-tight transition-transform duration-500 ease-out group-hover:-translate-y-1">
          {trip.destination}
        </h3>
        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
          <div className="overflow-hidden">
            <div className="pt-2 flex flex-col gap-2">
              <div className="h-px w-14 origin-left -rotate-6 bg-[var(--coral)]" />
              <p className="text-[11px] md:text-xs uppercase tracking-[0.14em] opacity-90">{trip.dates}</p>
              <p className="flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase opacity-80">
                Ask us to bring this itinerary back
                <span aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function CalendarGrid() {
  const { hovered, setHovered } = useMapHighlight();
  return (
    <section className="border-t border-[var(--ink)]">
      <div className="px-6 md:px-10 py-10 border-b border-[var(--ink)] text-center">
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">Scheduled Open Travel Packages</h2>
        <p className="mt-3 text-sm md:text-base uppercase tracking-[0.12em]">The best architectural destinations worldwide</p>
        <p className="mt-2 text-[11px] tracking-[0.22em] uppercase">
          <a href="/contact" className="underline">Contact us</a> for information on current open trips
        </p>
      </div>

      <div className="border-b border-[var(--ink)] overflow-hidden bg-[var(--paper)]">
        <div className="marquee-fast py-3 text-[12px] tracking-[0.22em] uppercase font-bold">
          <span>{TOP} </span>
          <span aria-hidden>{TOP} </span>
        </div>
      </div>

      {/* Calendar grid — full width */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[var(--paper)] border-b border-[var(--ink)]">
        {MONTHS.map((m) => {
          const slug = MONTH_TO_SLUG[m];
          const trip = slug ? TRIPS.find((t) => t.slug === slug) : undefined;
          const isActive = !!trip && hovered === trip.slug;
          return trip ? (
            <Link
              key={m}
              to="/trips/$slug"
              params={{ slug: trip.slug }}
              onMouseEnter={() => setHovered(trip.slug)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(trip.slug)}
              onBlur={() => setHovered(null)}
              className={
                "group aspect-[4/5] flex flex-col bg-[var(--ink)] outline-none transition-shadow duration-200 " +
                (isActive ? "ring-2 ring-inset ring-[var(--coral)]" : "")
              }
            >
              <div className="flex items-center justify-center gap-3 px-3 py-3 text-[12px] md:text-sm tracking-[0.28em] uppercase text-[var(--paper)] font-bold">
                <span>{m}</span>
                <span className="opacity-70">2026</span>
              </div>
              <div className="flex-1 overflow-hidden relative">
                <img src={trip.image} alt={trip.destination} loading="lazy" width={500} height={600} className={"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 " + (isActive ? "scale-105" : "")}/>
                  <div className={"absolute inset-0 bg-[var(--coral)]/0 group-hover:bg-[var(--coral)]/25 transition-colors duration-500 mix-blend-multiply pointer-events-none " + (isActive ? "bg-[var(--coral)]/25" : "")}/>
                </div>
                <div className={"px-3 py-3 flex items-center justify-center gap-3 text-[12px] md:text-sm tracking-[0.28em] uppercase text-[var(--paper)] font-bold transition-colors duration-300 group-hover:bg-[var(--coral)] group-hover:text-[var(--ink)] " + (isActive ? "bg-[var(--coral)] text-[var(--ink)]" : "")}>
                  <span>{trip.destination}</span>
                </div>
            </Link>
          ) : (
            <div key={m} className="aspect-[4/5] flex flex-col bg-[var(--ink)]">
              <div className="flex items-center justify-center gap-3 px-3 py-3 text-[12px] md:text-sm tracking-[0.28em] uppercase text-[var(--paper)] font-bold">
                <span>{m}</span>
                <span className="opacity-70">2026</span>
              </div>
              <div className="flex-1 bg-[var(--paper)]/5 flex items-center justify-center text-[11px] tracking-[0.22em] uppercase text-[var(--paper)]/50">
                Coming soon
              </div>
              <div className="py-3" />
            </div>
          );
        })}
      </div>

      {/* Spacer band to separate scheduled from proposed */}
      <div className="h-6 md:h-10 bg-[var(--paper)] border-b border-[var(--ink)]" />

      {/* Proposed trips — below the scheduled calendar */}
      <div className="border-b border-[var(--ink)]">
        <div className="px-6 md:px-10 py-10 border-b border-[var(--ink)] text-center">
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">Proposed Architecture Trips</h2>
          <p className="mt-3 text-sm md:text-base uppercase tracking-[0.12em]">Curated itineraries we're planning next</p>
          <p className="mt-2 text-[11px] tracking-[0.22em] uppercase">
            <a href="/contact" className="underline">Contact us</a> to express your interest or suggest a destination
          </p>
        </div>
        <div>
          {PROPOSED_GROUPS.map((group, gi) => {
            const trips = group
              .map((slug) => TRIPS.find((x) => x.slug === slug))
              .filter((x): x is (typeof TRIPS)[number] => !!x);
            if (trips.length === 0) return null;
            const [big, ...rest] = trips;
            const reversed = gi % 2 === 1;
            return (
              <div
                key={gi}
                className={
                  "flex flex-col md:flex-row border-b border-[var(--ink)] " +
                  (reversed ? "md:flex-row-reverse" : "")
                }
              >
                <SpotlightCard
                  trip={big}
                  delay={gi * 240}
                  className={
                    "aspect-[4/3] md:aspect-auto md:h-[520px] md:w-2/3 border-b md:border-b-0 border-[var(--ink)] " +
                    (reversed ? "md:border-l" : "md:border-r")
                  }
                />
                <div className="flex flex-col md:w-1/3">
                  {rest.map((t, ri) => (
                    <SpotlightCard
                      key={t.slug}
                      trip={t}
                      delay={gi * 240 + (ri + 1) * 80}
                      className={
                        "aspect-[4/3] md:aspect-auto md:h-[260px] " +
                        (ri === 0 ? "border-b border-[var(--ink)]" : "")
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <Link
          to="/trips"
          className="group relative block overflow-hidden border-t border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] px-6 md:px-10 py-6 md:py-8 text-center transition-colors duration-500 hover:bg-[var(--coral)] hover:text-[var(--paper)]"
        >
          <span className="relative z-10 inline-flex items-center gap-3 text-sm md:text-lg tracking-[0.22em] uppercase font-bold">
            <span className="transition-transform duration-500 group-hover:-translate-y-0.5">View all trips</span>
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span>
          </span>
        </Link>
      </div>

      <p className="px-6 md:px-10 py-10 border-t border-[var(--ink)] text-sm md:text-base uppercase tracking-[0.12em] leading-relaxed max-w-5xl">
        Your perspective is unique. Our tours are too · Travel with those who share your passion for lines, shapes, and spaces · Exclusive itineraries and technical access to the world's architectural masterpieces.
      </p>
    </section>
  );
}

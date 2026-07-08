import { Link } from "@tanstack/react-router";
import { TRIPS } from "@/data/trips";
import { useMapHighlight } from "./MapHighlightContext";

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {PROPOSED_SLUGS.map((slug, i) => {
            const t = TRIPS.find((x) => x.slug === slug);
            if (!t) return null;
            return (
              <Link
                key={slug}
                to="/trips/$slug"
                params={{ slug }}
                style={{ animationDelay: `${i * 80}ms` }}
                className="group relative block aspect-[4/5] overflow-hidden border-b border-r border-[var(--ink)] animate-fade-in"
              >
                <img
                  src={t.image}
                  alt={t.destination}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                {/* Base gradient for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                {/* Hover coral wash */}
                <div className="absolute inset-0 bg-[var(--coral)]/0 group-hover:bg-[var(--coral)]/25 transition-colors duration-500 mix-blend-multiply" />

                {/* Top-left country tag */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[var(--paper)]">
                  <span className="bg-[var(--ink)]/70 backdrop-blur px-2 py-1">{t.country}</span>
                  <span className="bg-[var(--paper)] text-[var(--ink)] px-2 py-1 font-bold translate-y-[-4px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">Explore →</span>
                </div>

                {/* Bottom content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-[var(--paper)]">
                  <div className="overflow-hidden">
                    <h3 className="text-xl md:text-2xl font-bold uppercase leading-tight tracking-tight transition-transform duration-500 group-hover:-translate-y-1">
                      {t.destination}
                    </h3>
                  </div>
                  <div className="mt-1 h-px w-10 bg-[var(--paper)] origin-left scale-x-100 group-hover:scale-x-[6] transition-transform duration-700" />
                  <div className="mt-2 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase">
                    <span>{t.dates}</span>
                    <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">Proposed</span>
                  </div>
                </div>
              </Link>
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

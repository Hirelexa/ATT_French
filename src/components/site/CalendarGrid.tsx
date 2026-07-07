import { Link } from "@tanstack/react-router";
import { TRIPS } from "@/data/trips";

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

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr]">
        {/* Calendar (left) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 border-b lg:border-b-0 lg:border-r border-[var(--ink)]">
          {MONTHS.map((m) => {
            const slug = MONTH_TO_SLUG[m];
            const trip = slug ? TRIPS.find((t) => t.slug === slug) : undefined;
            return (
              <div key={m} className="border-b border-r border-[var(--ink)] aspect-[4/5] flex flex-col">
                <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--ink)] text-[11px] tracking-[0.22em] uppercase">
                  <span className="font-bold">{m}</span>
                  <span>2026</span>
                </div>
                {trip ? (
                  <Link to="/trips/$slug" params={{ slug: trip.slug }} className="group flex-1 flex flex-col">
                    <div className="flex-1 overflow-hidden">
                      <img src={trip.image} alt={trip.destination} loading="lazy" width={500} height={600} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                    </div>
                    <div className="px-3 py-2 border-t border-[var(--ink)] flex items-center justify-between text-[11px] tracking-[0.22em] uppercase">
                      <span className="font-bold">{trip.destination}</span>
                      <span>{trip.status ?? trip.dates.split(",")[0]}</span>
                    </div>
                  </Link>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
                    Coming soon
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Proposed trips (right) */}
        <aside className="flex flex-col">
          <div className="px-4 py-3 border-b border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] text-[11px] tracking-[0.22em] uppercase font-bold">
            Proposed Architecture Trips
          </div>
          <div className="flex-1 flex flex-col">
            {PROPOSED_SLUGS.map((slug) => {
              const t = TRIPS.find((x) => x.slug === slug);
              if (!t) return null;
              return (
                <Link
                  key={slug}
                  to="/trips/$slug"
                  params={{ slug }}
                  className="group grid grid-cols-[96px_1fr] gap-3 border-b border-[var(--ink)] hover:bg-[var(--paleblue)] transition-colors"
                >
                  <div className="aspect-square overflow-hidden border-r border-[var(--ink)]">
                    <img src={t.image} alt={t.destination} loading="lazy" width={200} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex flex-col justify-center py-2 pr-3 min-w-0">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">{t.country}</span>
                    <span className="text-sm uppercase font-bold tracking-[0.03em] truncate">{t.destination}</span>
                    <span className="text-[10px] tracking-[0.2em] uppercase mt-1 truncate">{t.dates}</span>
                  </div>
                </Link>
              );
            })}
            <Link
              to="/trips"
              className="mt-auto px-4 py-4 text-[11px] tracking-[0.22em] uppercase font-bold flex items-center justify-between hover:bg-[var(--paleblue)] transition-colors"
            >
              <span>View all trips</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </aside>
      </div>

      <p className="px-6 md:px-10 py-10 border-t border-[var(--ink)] text-sm md:text-base uppercase tracking-[0.12em] leading-relaxed max-w-5xl">
        Your perspective is unique. Our tours are too · Travel with those who share your passion for lines, shapes, and spaces · Exclusive itineraries and technical access to the world's architectural masterpieces.
      </p>
    </section>
  );
}
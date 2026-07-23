import { Link } from "@tanstack/react-router";
import { useMapHighlight } from "./MapHighlightContext";
import type { Trip } from "./TripCard";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

// Every real departure (from we_travel_service Tour rows, managed via the CRM's
// /crm/calendar page) a trip has, each slotted into its own calendar month/year —
// a trip scheduled for both March and August shows up under both. Deliberately
// includes past-dated departures too: the CRM assigns a trip to a month, and
// that assignment should keep showing on this calendar even once the date has
// elapsed, rather than silently disappearing (the booking flow elsewhere is
// what's responsible for hiding past dates from customers).
//
// The API sends plain calendar dates ("2026-08-31", no time component), which JS
// parses as UTC midnight. Reading the month/year back out with the LOCAL getters
// (getMonth/getFullYear) re-interprets that instant in the viewer's timezone, so
// anyone west of UTC could see a trip dated the 1st shift into the previous
// month/day. Use the UTC getters instead so the calendar month always matches
// the date exactly as it was entered, regardless of the visitor's timezone.
function departureMonths(trip: Trip): { date: Date; year: number; month: number }[] {
  const byMonth = new Map<number, { date: Date; year: number; month: number }>();
  for (const d of trip.departures ?? []) {
    const date = new Date(d.date);
    if (Number.isNaN(date.getTime())) continue;
    const month = date.getUTCMonth();
    const existing = byMonth.get(month);
    // If a trip has two departures in the same month, keep the earliest one.
    if (!existing || date.getTime() < existing.date.getTime()) {
      byMonth.set(month, { date, year: date.getUTCFullYear(), month });
    }
  }
  return Array.from(byMonth.values());
}

const TOP =
  "PLAN YOUR YEAR OF ARCHITECTURE TOURS · BOOK YOUR SPOT NOW · START DISCOVERING · PLAN YOUR YEAR OF ARCHITECTURE TOURS · BOOK YOUR SPOT NOW ·";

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
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 text-[var(--paper)]">
        <span className="text-[9px] md:text-[10px] tracking-[0.22em] uppercase font-bold text-white/70 block mb-1">
          {trip.country}
        </span>
        <h3 className="text-base md:text-xl font-extrabold uppercase leading-tight tracking-tight text-white drop-shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
          {trip.destination}
        </h3>
      </div>
    </Link>
  );
}

type CalendarTile = { key: string; month: number; year: number; trip?: Trip };

export function CalendarGrid({ trips }: { trips: Trip[] }) {
  const { hovered, setHovered } = useMapHighlight();

  // Only "Open" (upcoming/active) trips are eligible for the scheduled calendar —
  // Completed/Sold out trips never appear here regardless of their departure dates.
  const openTrips = trips.filter((t) => t.status === "Open");

  // Group every open trip's soonest upcoming departure by its real calendar
  // month (Jan=0..Dec=11), independent of which month it is right now — this is
  // what keeps the row in fixed Jan→Dec order instead of rolling from today,
  // and lets more than one trip land under the same month.
  const entriesByMonth = new Map<number, { trip: Trip; date: Date; year: number }[]>();
  for (const trip of openTrips) {
    for (const { month, date, year } of departureMonths(trip)) {
      const list = entriesByMonth.get(month) ?? [];
      list.push({ trip, date, year });
      entriesByMonth.set(month, list);
    }
  }
  for (const list of entriesByMonth.values()) {
    list.sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  const now = new Date();
  const tiles: CalendarTile[] = [];
  for (let month = 0; month < 12; month++) {
    const entries = entriesByMonth.get(month);
    if (entries && entries.length > 0) {
      for (const entry of entries) {
        tiles.push({ key: `${month}-${entry.trip.slug}`, month, year: entry.year, trip: entry.trip });
      }
    } else {
      // No scheduled departure this month — keep the month visible as a
      // placeholder so Jan..Dec always renders as a complete, ordered row.
      tiles.push({ key: `${month}-empty`, month, year: now.getFullYear() });
    }
  }

  // Proposed trips spotlight the currently Open trips from the backend — fully
  // dynamic, no static/local fallback data. Grouped into rows of up to 3
  // (a big spotlight card + up to 2 smaller ones); the last row may be short.
  const PROPOSED_GROUPS: Trip[][] = [];
  for (let i = 0; i < openTrips.length; i += 3) {
    PROPOSED_GROUPS.push(openTrips.slice(i, i + 3));
  }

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

      {/* Calendar grid — full width, fixed Jan→Dec order */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[var(--paper)] border-b border-[var(--ink)]">
        {tiles.map(({ key, year, month, trip }) => {
          const m = MONTHS[month];
          const isActive = !!trip && hovered === trip.slug;
          return trip ? (
            <Link
              key={key}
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
                <span className="opacity-70">{year}</span>
              </div>
              <div className="flex-1 overflow-hidden relative">
                <img src={trip.image} alt={trip.destination} loading="lazy" width={500} height={600} className={"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 " + (isActive ? "scale-105" : "")} />
                <div className={"absolute inset-0 bg-[var(--coral)]/0 group-hover:bg-[var(--coral)]/25 transition-colors duration-500 mix-blend-multiply pointer-events-none " + (isActive ? "bg-[var(--coral)]/25" : "")} />
              </div>
              <div className={"px-3 py-3 flex items-center justify-center gap-3 text-[12px] md:text-sm tracking-[0.28em] uppercase text-[var(--paper)] font-bold transition-colors duration-300 group-hover:bg-[var(--coral)] group-hover:text-[var(--ink)] " + (isActive ? "bg-[var(--coral)] text-[var(--ink)]" : "")}>
                <span>{trip.destination}</span>
              </div>
            </Link>
          ) : (
            <div key={key} className="aspect-[4/5] flex flex-col bg-[var(--ink)]">
              <div className="flex items-center justify-center gap-3 px-3 py-3 text-[12px] md:text-sm tracking-[0.28em] uppercase text-[var(--paper)] font-bold">
                <span>{m}</span>
                <span className="opacity-70">{year}</span>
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
            if (group.length === 0) return null;
            const [big, ...rest] = group;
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
          <span className="relative z-10 inline-flex items-center justify-center gap-3 text-sm md:text-lg tracking-[0.22em] uppercase font-bold">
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

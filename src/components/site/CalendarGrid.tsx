import { Link } from "@tanstack/react-router";
import { useMapHighlight } from "./MapHighlightContext";
import { CTAButton } from "./CTAButton";
import type { Trip } from "./TripCard";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function departureMonths(trip: Trip): { date: Date; year: number; month: number }[] {
  const byMonth = new Map<number, { date: Date; year: number; month: number }>();
  for (const d of trip.departures ?? []) {
    const date = new Date(d.date);
    if (Number.isNaN(date.getTime())) continue;
    const month = date.getUTCMonth();
    const existing = byMonth.get(month);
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
  overrideLink,
}: {
  trip: Trip;
  delay: number;
  className?: string;
  overrideLink?: string;
}) {
  const content = (
    <>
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
    </>
  );
  const className2 = "group relative block overflow-hidden border-[var(--ink)] animate-fade-in " + className;
  const style = { animationDelay: `${delay}ms` };

  // Admin-configured link (Content > Home Page > Proposed Architecture Trips)
  // overrides the card's default destination — may be an external URL, so a
  // plain anchor is used rather than the typed router Link.
  if (overrideLink) {
    return (
      <a href={overrideLink} style={style} className={className2}>
        {content}
      </a>
    );
  }

  return (
    <Link to="/trips/$slug" params={{ slug: trip.slug }} style={style} className={className2}>
      {content}
    </Link>
  );
}

type CalendarTile = { key: string; month: number; year: number; trip?: Trip };

export type CalendarGridCopy = {
  scheduledMarquee?: string;
  scheduledHeading?: string;
  scheduledSubtitle?: string;
  proposedHeading?: string;
  proposedSubtitle?: string;
  proposedFooter?: string;
  proposedLinks?: (string | undefined)[];
};

export function CalendarGrid({ trips, copy = {} }: { trips: Trip[]; copy?: CalendarGridCopy }) {
  const { hovered, setHovered } = useMapHighlight();
  const marqueeText = copy.scheduledMarquee || TOP;
  const scheduledHeading = copy.scheduledHeading || "Scheduled Open Travel Packages";
  const scheduledSubtitle = copy.scheduledSubtitle || "The best architectural destinations worldwide";
  const proposedHeading = copy.proposedHeading || "Proposed Architecture Trips";
  const proposedSubtitle = copy.proposedSubtitle || "Curated itineraries we're planning next";
  const proposedFooter =
    copy.proposedFooter ||
    "Your perspective is unique. Our tours are too · Travel with those who share your passion for lines, shapes, and spaces · Exclusive itineraries and technical access to the world's architectural masterpieces.";

  // Only "Open" (upcoming/active) trips are eligible for the scheduled calendar
  const openTrips = trips.filter((t) => t.status === "Open");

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
      tiles.push({ key: `${month}-empty`, month, year: now.getFullYear() });
    }
  }

  // Curated by the client on the WordPress site (artchitectourstravel.com's
  // "PROPOSED ARCHITECTURE TRIPS" section) rather than auto-picked — all 4
  // real cards from that section, in the same order. The Chicago card's WP
  // link (/chicago-architecture-richard-rogers-frank-lloyd-wright/) is itself
  // a dead URL, but the real page exists in WordPress under a different slug
  // (chicago-architecture-frank-lloyd-wright-mies-van-der-rohe) with matching
  // title/content — that's the trip already in our system as
  // "architecture-of-chicago-wright-mies".
  const PROPOSED_CANDIDATES = [
    ["brazilian-architecture-niemeyer", "brazil-nye", "brazil"],
    ["architecture-of-france", "south-france", "france"],
    ["architecture-of-chicago-wright-mies", "chicago", "usa"],
    ["spanish-architecture-catalan-modernism", "andalusia", "barcelona-uia", "spain"],
  ];

  const matchedSlugs = new Set<string>();
  const proposedTrips: Trip[] = [];

  for (const group of PROPOSED_CANDIDATES) {
    const found = trips.find(
      (t) =>
        !matchedSlugs.has(t.slug) &&
        group.some(
          (cand) =>
            t.slug === cand ||
            t.slug.includes(cand) ||
            cand.includes(t.slug) ||
            t.slug.split("-")[0] === cand.split("-")[0] ||
            t.destination.toLowerCase().includes(cand.toLowerCase())
        )
    );
    if (found) {
      proposedTrips.push(found);
      matchedSlugs.add(found.slug);
    }
  }

  // Fallback: If any slot is missing, fill from trips to always provide exactly 4 trips
  for (const t of trips) {
    if (proposedTrips.length >= 4) break;
    if (!matchedSlugs.has(t.slug)) {
      proposedTrips.push(t);
      matchedSlugs.add(t.slug);
    }
  }

  return (
    <section className="border-t border-[var(--ink)]">
      <div className="px-6 md:px-10 py-10 border-b border-[var(--ink)] text-center">
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">{scheduledHeading}</h2>
        <p className="mt-3 text-sm md:text-base uppercase tracking-[0.12em]">{scheduledSubtitle}</p>
        <p className="mt-2 text-[11px] tracking-[0.22em] uppercase">
          <a href="/contact" className="underline">Contact us</a> for information on current open trips
        </p>
      </div>

      <div className="border-b border-[var(--ink)] overflow-hidden bg-[var(--paper)]">
        <div className="marquee-fast py-3 text-[12px] tracking-[0.22em] uppercase font-bold">
          <span>{marqueeText} </span>
          <span aria-hidden>{marqueeText} </span>
        </div>
      </div>

      {/* Calendar grid — full width, fixed Jan→Dec order */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-px bg-[var(--paper)] border-b border-[var(--ink)]">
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

      {/* Proposed trips — exactly 4 cards in 2 sections (1 big + 1 small per section) */}
      <div className="border-b border-[var(--ink)]">
        <div className="px-6 md:px-10 py-10 border-b border-[var(--ink)] text-center">
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">{proposedHeading}</h2>
          <p className="mt-3 text-sm md:text-base uppercase tracking-[0.12em]">{proposedSubtitle}</p>
          <p className="mt-2 text-[11px] tracking-[0.22em] uppercase">
            <a href="/contact" className="underline">Contact us</a> to express your interest or suggest a destination
          </p>
        </div>

        {proposedTrips.length >= 2 && (
          <div>
            {/* Section 1: 1 Big Image (left) + 1 Small Image (right) */}
            <div className="flex flex-col md:flex-row border-b border-[var(--ink)]">
              <SpotlightCard
                trip={proposedTrips[0]}
                delay={0}
                overrideLink={copy.proposedLinks?.[0]}
                className="aspect-[4/3] md:aspect-auto md:h-[420px] md:w-2/3 border-b md:border-b-0 md:border-r border-[var(--ink)]"
              />
              <SpotlightCard
                trip={proposedTrips[1]}
                delay={120}
                overrideLink={copy.proposedLinks?.[1]}
                className="aspect-[4/3] md:aspect-auto md:h-[420px] md:w-1/3"
              />
            </div>

            {/* Section 2: 1 Small Image (left) + 1 Big Image (right) */}
            {proposedTrips.length >= 4 && (
              <div className="flex flex-col md:flex-row border-b border-[var(--ink)]">
                <SpotlightCard
                  trip={proposedTrips[2]}
                  delay={240}
                  overrideLink={copy.proposedLinks?.[2]}
                  className="aspect-[4/3] md:aspect-auto md:h-[420px] md:w-1/3 border-b md:border-b-0 md:border-r border-[var(--ink)]"
                />
                <SpotlightCard
                  trip={proposedTrips[3]}
                  delay={360}
                  overrideLink={copy.proposedLinks?.[3]}
                  className="aspect-[4/3] md:aspect-auto md:h-[420px] md:w-2/3"
                />
              </div>
            )}
          </div>
        )}
        <Link
          to="/trips"
          className="group relative block overflow-hidden border-t border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] px-6 md:px-10 py-6 md:py-8 text-center transition-colors duration-500 hover:bg-[var(--coral)] hover:text-[var(--paper)]"
        >
          <span className="relative z-10 inline-flex items-center justify-center gap-3 text-sm md:text-lg tracking-[0.22em] uppercase font-bold">
            <span className="transition-transform duration-500 group-hover:-translate-y-0.5">View all trips</span>
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span>
          </span>
        </Link>
        <div className="border-t border-[var(--ink)] px-6 md:px-10 py-8 md:py-10 flex justify-center">
          <CTAButton to="/contact" hash="form">Customize Your Trip</CTAButton>
        </div>
      </div>

      <p className="px-6 md:px-10 py-10 border-t border-[var(--ink)] text-sm md:text-base uppercase tracking-[0.12em] leading-relaxed max-w-5xl">
        {proposedFooter}
      </p>
    </section>
  );
}

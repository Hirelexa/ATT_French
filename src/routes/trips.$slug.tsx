import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { fetchTrip, fetchTrips } from "@/lib/api";
import { TripGridDetail } from "@/components/site/TripGridDetail";
import { getTripStatusLabel } from "@/components/site/TripCard";

import { cleanRawMarkup } from "@/lib/sanitizeProgramText";

// Fixed "More departures" set, shown identically on every trip page.
const MORE_DEPARTURES_SLUGS = [
  "architecture-trip-to-helsinki-alvar-aalto",
  "trip-architecture-south-of-france",
  "architecture-trip-to-argentinauruguay",
  "a-journey-through-moroccan-architecture-rabat-casablanca-marrakech",
  "architectural-trip-to-brazil",
];

export const Route = createFileRoute("/trips/$slug")({
  // Trip content is edited live from the CRM, so cached loader data must not be
  // reused across visits — otherwise edits don't show up until a hard refresh.
  staleTime: 0,
  loader: async ({ params }) => {
    const trip = await fetchTrip(params.slug);
    if (!trip) throw notFound();
    // "More departures" is a fixed, curated set of 5 trips shown the same way on
    // every trip page (matching the reference site's behavior) rather than a
    // per-page computed list.
    const otherTrips = await fetchTrips({ slugs: MORE_DEPARTURES_SLUGS });
    return { trip, otherTrips: otherTrips.filter((t) => t.slug !== params.slug).slice(0, 4) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Trip not found — Artchitectours" }, { name: "robots", content: "noindex" }] };
    }
    const { trip } = loaderData;
    const cleanDestination = cleanRawMarkup(trip.destination);
    const cleanDates = cleanRawMarkup(trip.dates);
    const metaDesc = cleanRawMarkup(
      trip.intro
        ? `${cleanDestination} Architectural Journey: ${trip.intro.slice(0, 150)}...`
        : `Architect-led travel to ${cleanDestination}. ${cleanDates}. Private access, studio visits, and landmark architecture.`
    );

    return {
      meta: [
        { title: `${cleanDestination} Architectural Trip — Artchitectours` },
        { name: "description", content: metaDesc },
        { property: "og:title", content: `${cleanDestination} Architectural Trip — Artchitectours` },
        { property: "og:description", content: metaDesc },
      ],
    };
  },
  component: TripDetail,
  notFoundComponent: () => (
    <PageFrame><div className="p-10 uppercase tracking-[0.22em] font-mono">Trip not found</div></PageFrame>
  ),
  errorComponent: () => (
    <PageFrame><div className="p-10 uppercase tracking-[0.22em] font-mono">Something went wrong fetching trip data</div></PageFrame>
  ),
});

function TripDetail() {
  const { trip, otherTrips } = Route.useLoaderData();

  const now = Date.now();
  const validDepartures = (trip.departures ?? []).filter((d) => {
    const t = new Date(d.date).getTime();
    return !Number.isNaN(t) && t >= now;
  });
  const totalSlots = validDepartures.reduce((sum, d) => sum + (d.availableSlots || 0), 0);

  const slotsOrParticipants =
    totalSlots > 0
      ? `${totalSlots} ${totalSlots === 1 ? "SPOT" : "SPOTS"} AVAILABLE`
      : trip.participants
      ? `${trip.participants.toUpperCase()} PARTICIPANTS`
      : "LIMITED GROUP";

  const marqueeLine =
    `${trip.destination.toUpperCase()} · ${trip.dates.toUpperCase()} · ` +
    `${slotsOrParticipants} · ` +
    `${(trip.highlightsTag ?? "ARCHITECT-LED HIGHLIGHTS").toUpperCase()}`;

  return (
    <PageFrame>
      {/* Red scrolling marquee strip */}
      <div className="bg-[var(--coral)] text-[var(--paper)] border-b border-[var(--ink)] overflow-hidden h-[36px] md:h-[42px] flex items-center">
        <div className="marquee-fast text-[12px] md:text-[13px] tracking-[0.22em] uppercase font-bold px-3">
          <span>{marqueeLine} · {marqueeLine} · </span>
          <span aria-hidden>{marqueeLine} · {marqueeLine} · </span>
        </div>
      </div>

      {/* Main 3-Column Reference UI Layout */}
      <div className="p-4 md:p-8 bg-[var(--paper)] border-b border-[var(--ink)]">
        {/* key={trip.slug} forces a remount when navigating between trips —
            TripGridDetail seeds selectedDeparture/selectedReturn/selectedStar
            etc. from `trip` via useState only once at mount, so without a
            remount it keeps showing the previous trip's selected date. */}
        <TripGridDetail key={trip.slug} trip={trip} />
      </div>

      {/* More departures section */}
      <section className="border-t border-[var(--ink)]">
        <div className="px-6 md:px-10 py-8 border-b border-[var(--ink)]">
          <h2 className="text-2xl md:text-4xl font-bold uppercase font-mono">More departures</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {otherTrips.map((t) => (
            <Link
              key={t.slug}
              to="/trips/$slug"
              params={{ slug: t.slug }}
              className="group block border-b border-r border-[var(--ink)]"
            >
              <div className="aspect-[4/5] overflow-hidden border-b border-[var(--ink)]">
                <img
                  src={t.image}
                  alt={t.destination}
                  loading="lazy"
                  width={500}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between text-xs md:text-sm tracking-[0.14em] uppercase font-mono font-bold">
                <span className="font-bold">{t.destination}</span>
                <span>{t.status ? getTripStatusLabel(t) : t.month}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
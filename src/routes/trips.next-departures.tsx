import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { fetchTrips } from "@/lib/api";

const MONTH_MAP: Record<string, number> = {
  JAN: 1, JANUARY: 1,
  FEB: 2, FEBRUARY: 2,
  MAR: 3, MARCH: 3,
  APR: 4, APRIL: 4,
  MAY: 5,
  JUN: 6, JUNE: 6,
  JUL: 7, JULY: 7,
  AUG: 8, AUGUST: 8,
  SEP: 9, SEPTEMBER: 9, OCT: 10, OCTOBER: 10,
  NOV: 11, NOVEMBER: 11,
  DEC: 12, DECEMBER: 12,
};

function parseTripStartDate(trip: { dates?: string; month?: string; departures?: Array<{ date: string }> }): number {
  if (trip.departures && trip.departures.length > 0) {
    const validTimes = trip.departures.map((d) => new Date(d.date).getTime()).filter((t) => !isNaN(t));
    if (validTimes.length > 0) return Math.min(...validTimes);
  }
  const text = `${trip.dates || ""} ${trip.month || ""}`.toUpperCase();
  const yearMatch = text.match(/202\d/);
  const year = yearMatch ? parseInt(yearMatch[0], 10) : 2026;

  let monthNum = 12;
  for (const [mName, mVal] of Object.entries(MONTH_MAP)) {
    if (text.includes(mName)) {
      monthNum = mVal;
      break;
    }
  }
  const dayMatch = text.match(/\b([1-3]?[0-9])\b/);
  const day = dayMatch ? parseInt(dayMatch[1], 10) : 1;
  return new Date(year, monthNum - 1, day).getTime();
}

const SCHEDULED_SLUGS = new Set([
  "architecture-trip-to-argentinauruguay",
  "a-journey-through-moroccan-architecture-rabat-casablanca-marrakech",
  "architectural-trip-to-brazil",
  "trip-architecture-south-of-france",
  "architecture-trip-to-chicago",
  "architecture-trip-to-helsinki-alvar-aalto",
]);

export const Route = createFileRoute("/trips/next-departures")({
  loader: async () => {
    const allTrips = await fetchTrips({});
    const filtered = allTrips.filter((t) => {
      const s = t.slug.toLowerCase();
      const isAllowed = SCHEDULED_SLUGS.has(s);
      const hasDates = Boolean(t.dates && t.dates.trim() !== "" && !t.dates.toLowerCase().includes("on request"));
      const hasPrice = Boolean(t.price && t.price.trim() !== "" && !t.price.toLowerCase().includes("on request"));
      return isAllowed && hasDates && hasPrice;
    });

    return filtered.sort((a, b) => parseTripStartDate(a) - parseTripStartDate(b));
  },
  head: () => ({
    meta: [
      { title: "Next Departures — Artchitectours" },
      { name: "description", content: "Upcoming architectural trip departures. Book your next journey." },
      { property: "og:title", content: "Next Departures — Artchitectours" },
      { property: "og:description", content: "Upcoming architectural trip departures." },
    ],
  }),
  component: NextDepartures,
});

const M = "NEXT DEPARTURES · NEXT DEPARTURES · NEXT DEPARTURES · NEXT DEPARTURES · NEXT DEPARTURES";

const BADGE_TOPS = ["22%", "58%", "38%", "66%"];

function NextDepartures() {
  const open = Route.useLoaderData();

  return (
    <PageFrame marquee="coral" marqueeMessage={M}>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 px-6 md:px-10 py-8 md:py-10">
        {open.map((t, i) => {
          const side = i % 2 === 0 ? "right" : "left";
          const top = BADGE_TOPS[i % BADGE_TOPS.length];
          return (
            <Link
              key={t.slug}
              to="/trips/$slug"
              params={{ slug: t.slug }}
              className="group flex flex-col h-full border border-[var(--ink)] bg-[var(--paper)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="bg-[var(--ink)] text-[var(--paper)] px-4 py-3 text-sm md:text-base font-bold uppercase tracking-wide text-center min-h-[4.5rem] flex items-center justify-center border-b border-[var(--ink)]">
                {t.destination}
              </div>
              <div className="relative aspect-[3/5] overflow-hidden border-b border-[var(--ink)] flex-1">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.destination}
                    loading="lazy"
                    width={500}
                    height={833}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span
                  className={
                    "absolute -translate-y-1/2 z-10 whitespace-nowrap rounded-full bg-[var(--coral)] text-[var(--paper)] border border-[var(--ink)] px-4 py-2 text-sm md:text-base font-bold shadow-sm uppercase " +
                    (side === "right"
                      ? "right-3 md:right-4"
                      : "left-3 md:left-4")
                  }
                  style={{ top }}
                >
                  {`price ${t.price}`}
                </span>
              </div>
              <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-3 text-sm md:text-base font-bold uppercase tracking-wide text-center mt-auto">
                {t.dates}
              </div>
            </Link>
          );
        })}
      </section>
    </PageFrame>
  );
}
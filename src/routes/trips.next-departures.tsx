import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { fetchTrips } from "@/lib/api";

export const Route = createFileRoute("/trips/next-departures")({
  loader: async () => {
    const allOpen = await fetchTrips({ status: "Open" });
    const filtered = allOpen.filter((t) => {
      const hasPrice = Boolean(t.price && t.price.trim() !== "" && !t.price.toLowerCase().includes("on request"));
      const hasDates = Boolean(t.dates && t.dates.trim() !== "" && !t.dates.toLowerCase().includes("on request"));
      return hasPrice && hasDates;
    });

    return filtered.sort((a, b) => {
      const getMinDate = (trip: typeof a) => {
        if (!trip.departures || trip.departures.length === 0) return Number.MAX_SAFE_INTEGER;
        return Math.min(...trip.departures.map((d) => new Date(d.date).getTime()).filter((t) => !isNaN(t)));
      };
      return getMinDate(a) - getMinDate(b);
    });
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
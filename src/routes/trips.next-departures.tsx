import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { TRIPS } from "@/data/trips";

export const Route = createFileRoute("/trips/next-departures")({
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

function NextDepartures() {
  const open = TRIPS.filter((t) => t.status === "Open");

  return (
    <PageFrame marquee="coral" marqueeMessage={M}>

      <section className="px-6 md:px-10 py-8 border-b border-[var(--ink)]">
        <h1 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">
          Next Departures 2026
        </h1>
        <p className="mt-3 text-[11px] tracking-[0.22em] uppercase">
          Curated architectural journeys · Limited group size
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {open.map((t) => (
          <Link
            key={t.slug}
            to="/trips/$slug"
            params={{ slug: t.slug }}
            className="group flex flex-col border-b border-r border-[var(--ink)]"
          >
            <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-2 text-[10px] tracking-[0.22em] uppercase text-center">
              {t.destination}
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={t.image}
                alt={t.destination}
                loading="lazy"
                width={500}
                height={666}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 flex flex-col items-center justify-center w-16 h-16 rounded-full bg-[var(--coral)] text-[var(--paper)] border border-[var(--ink)] text-[10px] tracking-[0.1em] uppercase font-bold leading-tight text-center">
                {t.price === "On request" ? (
                  <span className="text-[9px]">On<br/>request</span>
                ) : (
                  <>
                    <span>Price</span>
                    <span className="text-xs">{t.price.replace("€", "").trim()}€</span>
                  </>
                )}
              </span>
            </div>
            <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-2 text-[10px] tracking-[0.22em] uppercase text-center">
              {t.dates}
            </div>
          </Link>
        ))}
      </section>
    </PageFrame>
  );
}
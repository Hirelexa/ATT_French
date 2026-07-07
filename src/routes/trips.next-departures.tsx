import { createFileRoute } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { TripCard } from "@/components/site/TripCard";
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

const M = "NEXT DEPARTURES";

function NextDepartures() {
  return (
    <PageFrame marquee="coral">
      <div className="bg-[var(--coral)] text-[var(--paper)] border-b border-[var(--ink)] overflow-hidden">
        <div className="marquee-fast py-3 text-lg md:text-2xl tracking-[0.22em] uppercase font-bold">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>{M} ·&nbsp;</span>
          ))}
        </div>
      </div>

      <section className="px-6 md:px-10 py-8 border-b border-[var(--ink)]">
        <h1 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">
          Next Departures 2026
        </h1>
        <p className="mt-3 text-[11px] tracking-[0.22em] uppercase">
          Curated architectural journeys · Limited group size
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {TRIPS.map((t) => (
          <div key={t.slug} className="border-b border-r border-[var(--ink)]">
            <TripCard trip={t} />
          </div>
        ))}
      </section>
    </PageFrame>
  );
}
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { TripCard } from "@/components/site/TripCard";
import { fetchTrips } from "@/lib/api";

type TripsSearch = { region?: string };

export const Route = createFileRoute("/trips/")({
  loader: () => fetchTrips(),
  validateSearch: (search: Record<string, unknown>): TripsSearch => ({
    region: typeof search.region === "string" ? search.region : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Trips — Artchitectours" },
      { name: "description", content: "Architectural trips curated by architects across the world." },
      { property: "og:title", content: "Trips — Artchitectours" },
      { property: "og:description", content: "Architectural trips curated by architects." },
    ],
  }),
  component: TripsIndex,
});

function TripsIndex() {
  const allTrips = Route.useLoaderData();
  const { region: regionSlug } = Route.useSearch();
  const activeRegion = REGIONS.find((r) => r.slug === regionSlug);
  const regionsToShow = activeRegion ? [activeRegion] : REGIONS;

  const headingCount = activeRegion
    ? allTrips.filter((t) => activeRegion.countries.includes(t.country)).length
    : allTrips.length;

  return (
    <PageFrame>
      <section id="destinations">
        <div className="px-6 md:px-10 py-8 border-b border-[var(--ink)] flex items-end justify-between flex-wrap gap-4">
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">
            {activeRegion ? activeRegion.name : "All Destinations"}
          </h2>
          <span className="text-[11px] tracking-[0.22em] uppercase">
            {headingCount} {headingCount === 1 ? "trip" : "trips"}{activeRegion ? "" : " / 2026"}
          </span>
        </div>
        {regionsToShow.map((region, i) => {
          const trips = allTrips.filter((t) => region.countries.includes(t.country));
          if (!trips.length) return null;
          return (
            <div key={region.name} id={region.slug} className="scroll-mt-[52px]">
              {!activeRegion && (
                <div className="flex items-center gap-4 md:gap-6 px-6 md:px-10 py-6 md:py-8 border-b border-t-4 border-t-[var(--coral)] border-[var(--ink)] bg-[oklch(0.97_0.008_235)]">
                  <span aria-hidden className="text-3xl md:text-5xl font-bold text-[var(--coral)] leading-none shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex-1 min-w-0 text-2xl md:text-4xl font-bold uppercase leading-[0.95] tracking-tight">
                    {region.name}
                  </h3>
                  <span className="shrink-0 text-[11px] tracking-[0.22em] uppercase border border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5">
                    {trips.length} {trips.length === 1 ? "trip" : "trips"}
                  </span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {trips.map((t) => (
                  <div key={t.slug} className="border-b border-r border-[var(--ink)]">
                    <TripCard trip={t} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {activeRegion && (
          <div className="px-6 md:px-10 py-10 flex justify-center border-t border-[var(--ink)]">
            <Link
              to="/trips"
              className="bg-[var(--ink)] text-white font-bold px-6 py-3 text-[11px] tracking-[0.22em] uppercase hover:bg-[oklch(0.25_0_0)] transition-colors"
            >
              View all destinations
            </Link>
          </div>
        )}
      </section>
    </PageFrame>
  );
}

const REGIONS: { name: string; slug: string; countries: string[] }[] = [
  { name: "Europe", slug: "europe", countries: ["Spain", "Italy", "France", "Finland", "Norway", "Denmark"] },
  { name: "Americas", slug: "americas", countries: ["USA", "USA · Canada", "Brazil"] },
  { name: "Asia", slug: "asia", countries: ["Japan", "China"] },
  { name: "Africa & Middle East", slug: "africa-middle-east", countries: ["Morocco", "Middle East", "UAE"] },
];

export const TRIPS_REGIONS = REGIONS;

import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { TripCard } from "@/components/site/TripCard";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { fetchTrips, fetchDestinations } from "@/lib/api";
import { groupTripsByRegion } from "@/lib/regions";
import { usePageZoom } from "@/lib/usePageZoom";
import { breadcrumbJsonLd, buildHead, graphJsonLd, itemListJsonLd } from "@/lib/seo";

// The former ?region= filter now lives at /destinations/<region> (server-side
// 301 in src/lib/redirects.ts), so this page is the single full catalogue.
export const Route = createFileRoute("/trips/")({
  // Trip content is edited live from the CRM, so cached loader data must not be
  // reused across visits — otherwise edits don't show up until a hard refresh.
  staleTime: 0,
  loader: async () => {
    const [trips, destinations] = await Promise.all([fetchTrips(), fetchDestinations()]);
    return { trips, destinations };
  },
  head: ({ loaderData }) =>
    buildHead({
      title: "Architecture Trips Worldwide Guided by Architects",
      description:
        "All Artchitectours architecture trips: scheduled group departures and proposed itineraries in Europe, the Americas, Asia and the Middle East, curated and guided by architects.",
      path: "/trips",
      jsonLd: graphJsonLd([
        breadcrumbJsonLd([{ name: "Trips", path: "/trips" }]),
        itemListJsonLd(
          "Architecture trips",
          (loaderData?.trips ?? []).map((t) => ({ name: t.destination, path: `/trips/${t.slug}` })),
        ),
      ]),
    }),
  component: TripsIndex,
});

function TripsIndex() {
  usePageZoom();
  const { trips: allTrips, destinations } = Route.useLoaderData();
  const regions = groupTripsByRegion(allTrips, destinations).filter((r) => r.trips.length > 0);

  return (
    <PageFrame>
      <section id="destinations">
        <div className="px-6 md:px-10 py-8 border-b border-[var(--ink)] flex items-end justify-between flex-wrap gap-4">
          <div>
            <Breadcrumbs items={[{ name: "Trips" }]} className="mb-3" />
            <h1 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">
              Architecture trips
            </h1>
          </div>
          <span className="text-[11px] tracking-[0.22em] uppercase">
            {allTrips.length} {allTrips.length === 1 ? "trip" : "trips"}
          </span>
        </div>
        {regions.map((region, i) => (
          <div key={region.slug} id={region.slug} className="scroll-mt-[52px]">
            <div className="flex items-center gap-4 md:gap-6 px-6 md:px-10 py-6 md:py-8 border-b border-t-4 border-t-[var(--coral)] border-[var(--ink)] bg-[oklch(0.97_0.008_235)]">
              <span
                aria-hidden
                className="text-3xl md:text-5xl font-bold text-[var(--coral-ink)] leading-none shrink-0"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="flex-1 min-w-0 text-2xl md:text-4xl font-bold uppercase leading-[0.95] tracking-tight">
                <Link
                  to="/destinations/$region"
                  params={{ region: region.slug }}
                  className="hover:underline underline-offset-4"
                >
                  {region.name}
                </Link>
              </h2>
              <span className="shrink-0 text-[11px] tracking-[0.22em] uppercase border border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5">
                {region.trips.length} {region.trips.length === 1 ? "trip" : "trips"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {region.trips.map((t) => (
                <div
                  key={t.slug}
                  className="border-b border-r border-[var(--ink)] flex flex-col h-full"
                >
                  <TripCard trip={t} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageFrame>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-architecture.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { MapSection } from "@/components/site/MapSection";
import { CalendarGrid } from "@/components/site/CalendarGrid";
import { MapHighlightProvider } from "@/components/site/MapHighlightContext";
import { fetchTrips } from "@/lib/api";
import { usePageZoom } from "@/lib/usePageZoom";

export const Route = createFileRoute("/")({
  loader: () => fetchTrips(),
  head: () => ({
    meta: [
      { title: "Artchitectours — Travel : Live the Architecture" },
      {
        name: "description",
        content:
          "Travel agency expert in architectural trips. Curated by architects.",
      },
      { property: "og:title", content: "Artchitectours" },
      {
        property: "og:description",
        content: "Travel : Live the Architecture",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const trips = Route.useLoaderData();
  usePageZoom();
  return (
    <PageFrame navCollapsible={false}>
      <section className="relative w-full flex-1 min-h-[560px] sm:min-h-[640px] lg:min-h-[720px] overflow-hidden border-b border-[var(--ink)]">
        <img
          src={hero}
          alt="Architectural building"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white uppercase leading-[1.1] tracking-[-0.02em] font-bold px-6 max-w-3xl drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
            <div className="text-[22px] sm:text-[28px] md:text-[36px] lg:text-[44px]">
              Explore the classics<br />
              and the newest<br />
              in architecture<br />
              from all over the world.
            </div>
          </div>
        </div>
      </section>
      <MapHighlightProvider>
        <MapSection trips={trips} />
        <CalendarGrid trips={trips} />
      </MapHighlightProvider>
    </PageFrame>
  );
}
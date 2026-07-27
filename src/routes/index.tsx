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
          <div className="text-center text-white uppercase leading-[1.1] tracking-[-0.02em] font-extrabold px-6 max-w-4xl drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
            <div className="text-[24px] sm:text-[32px] md:text-[42px] lg:text-[50px] font-extrabold tracking-tight">
              EXPLORE THE CLASSICS<br />
              AND THE NEWEST<br />
              IN ARCHITECTURE<br />
              FROM ALL OVER THE WORLD.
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
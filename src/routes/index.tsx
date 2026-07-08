import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-architecture.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { MapSection } from "@/components/site/MapSection";
import { CalendarGrid } from "@/components/site/CalendarGrid";
import { MapHighlightProvider } from "@/components/site/MapHighlightContext";

export const Route = createFileRoute("/")({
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
  return (
    <PageFrame navCollapsible={false}>
      <section className="relative w-full flex-1 min-h-[520px] overflow-hidden border-b border-[var(--ink)]">
        <img
          src={hero}
          alt="Architectural building"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-[var(--ink)] uppercase font-mono leading-[1.05] tracking-[-0.03em] font-medium px-6 max-w-3xl">
            <div className="text-[16px] sm:text-[20px] md:text-[26px] lg:text-[32px] font-medium">
              Explore the classics<br />
              and the newest<br />
              in architecture<br />
              from all over the world.
            </div>
          </div>
        </div>
      </section>
      <MapHighlightProvider>
        <MapSection />
        <CalendarGrid />
      </MapHighlightProvider>
    </PageFrame>
  );
}
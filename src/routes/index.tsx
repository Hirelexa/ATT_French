import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-architecture.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { MapSection } from "@/components/site/MapSection";
import { CalendarGrid } from "@/components/site/CalendarGrid";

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
    <PageFrame>
      <section className="relative w-full flex-1 min-h-[520px] overflow-hidden border-b border-[var(--ink)]">
        <img
          src={hero}
          alt="Architectural building"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-[var(--ink)] uppercase font-mono leading-[0.88] tracking-[-0.03em] font-medium px-6 py-6 md:px-10 md:py-8 lg:px-12 lg:py-10 bg-[var(--paper)]/80 backdrop-blur-sm border border-[var(--ink)] max-w-3xl mx-6 shadow-sm">
            <div className="text-[28px] sm:text-[36px] md:text-[48px] lg:text-[60px] xl:text-[72px] font-medium mb-2">
              Explore the classics and the newest in architecture
            </div>
            <div className="text-[28px] sm:text-[36px] md:text-[48px] lg:text-[60px] xl:text-[72px] font-medium">
              from all over the world.
            </div>
          </div>
        </div>
      </section>
      <MapSection />
      <CalendarGrid />
    </PageFrame>
  );
}
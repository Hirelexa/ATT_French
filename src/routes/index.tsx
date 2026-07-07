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
        <div className="absolute inset-0 bg-[var(--paper)]/25" />
        <div className="absolute inset-0 flex items-center justify-center px-6 py-20">
          <div className="text-center text-[var(--ink)] uppercase font-mono leading-[1] tracking-[-0.02em] font-medium px-6 py-8 sm:px-10 sm:py-12 max-w-4xl bg-[var(--paper)]/60 backdrop-blur-sm">
            <div className="text-[22px] sm:text-[28px] md:text-[34px] lg:text-[40px] font-medium mb-2">
              Explore the classics and the newest in architecture
            </div>
            <div className="text-[22px] sm:text-[28px] md:text-[34px] lg:text-[40px] font-medium">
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
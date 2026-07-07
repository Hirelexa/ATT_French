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
          <div className="text-center text-[var(--ink)] leading-[1.05] tracking-[-0.02em] font-medium px-6 max-w-4xl">
            <div className="text-[28px] md:text-[44px] font-medium mb-4">
              Explore the classics and the newest in architecture<br />
              from all over the world.
            </div>
            <div className="text-[18px] md:text-[24px] font-semibold uppercase tracking-[0.12em] mt-6 mb-3">
              Architecture Lovers
            </div>
            <div className="text-[16px] md:text-[22px] font-normal leading-[1.4]">
              From the historic masters to the star architects, passing<br />
              through local architects and smart constructions.
            </div>
          </div>
        </div>
      </section>
      <MapSection />
      <CalendarGrid />
    </PageFrame>
  );
}
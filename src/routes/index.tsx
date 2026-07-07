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
          <div className="text-center text-[var(--ink)] uppercase font-mono leading-[0.92] tracking-[-0.03em] font-medium px-6 max-w-5xl">
            <div className="text-[24px] sm:text-[30px] md:text-[42px] lg:text-[54px] font-medium mb-1">
              Explore the classics and the newest in architecture
            </div>
            <div className="text-[24px] sm:text-[30px] md:text-[42px] lg:text-[54px] font-medium mb-8">
              from all over the world.
            </div>
            <div className="text-[18px] sm:text-[22px] md:text-[28px] lg:text-[34px] font-semibold mb-2">
              Architecture Lovers
            </div>
            <div className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[22px] font-normal leading-[1.35] tracking-[0.02em] max-w-3xl mx-auto">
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
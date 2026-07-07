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
      <section data-nav-target="/" className="relative w-full flex-1 min-h-[520px] overflow-hidden border-b border-[var(--ink)]">
        <img
          src={hero}
          alt="Architectural building"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-[var(--ink)] uppercase leading-[0.92] tracking-[-0.03em] font-medium px-6">
            <div className="text-[42px] md:text-[64px] font-medium mb-2">TYPOGRAPHIE:</div>
            <div className="text-[52px] md:text-[78px] font-extrabold">TT INTERPHASES</div>
            <div className="text-[48px] md:text-[72px] font-extrabold">MONO</div>
          </div>
        </div>
      </section>
      <div data-nav-target="/trips">
        <MapSection />
        <CalendarGrid />
      </div>
    </PageFrame>
  );
}
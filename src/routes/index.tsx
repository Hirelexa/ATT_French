import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-architecture.jpg";
import { PageFrame } from "@/components/site/PageFrame";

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
      <section className="relative w-full h-[calc(100vh-14rem)] min-h-[420px] md:h-[calc(100vh-11rem)] overflow-hidden">
        <img
          src={hero}
          alt="Architectural building"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-[var(--ink)] font-bold uppercase leading-[0.95] tracking-[0.02em] px-6">
            <div className="text-sm md:text-base tracking-[0.28em] mb-4">
              TYPOGRAPHIE:
            </div>
            <div className="text-5xl md:text-8xl">TT INTERPHASES</div>
            <div className="text-5xl md:text-8xl">MONO</div>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
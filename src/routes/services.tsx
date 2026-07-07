import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/trip-porto.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Travel Services — Artchitectours" },
      { name: "description", content: "Bespoke architectural travel services: group trips, custom itineraries, corporate journeys." },
      { property: "og:title", content: "Travel Services — Artchitectours" },
      { property: "og:description", content: "Bespoke architectural travel services." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageFrame>
      <HeroLayout image={img} eyebrow="Travel Services" title={<>Design your<br/>Journey</>}>
        <CTAButton to="/trips/next-departures">Group Trips</CTAButton>
        <CTAButton to="/contact">Custom Itineraries</CTAButton>
        <CTAButton to="/contact">Corporate Journeys</CTAButton>
      </HeroLayout>

      <section className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--ink)]">
        {[
          { n: "01", t: "Group Trips", body: "Small-group departures with private access, led by architects." },
          { n: "02", t: "Custom Itineraries", body: "Tailored architectural journeys, built around your interests and calendar." },
          { n: "03", t: "Corporate", body: "Studio trips, client experiences and educational programs for practices and schools." },
        ].map((s) => (
          <div key={s.n} className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-[var(--ink)] last:border-r-0 flex flex-col gap-6 min-h-[280px]">
            <div className="text-[11px] tracking-[0.22em] uppercase">{s.n} / Service</div>
            <h3 className="text-2xl md:text-3xl font-bold uppercase leading-[0.95]">{s.t}</h3>
            <p className="text-sm uppercase tracking-[0.05em] leading-relaxed">{s.body}</p>
          </div>
        ))}
      </section>
    </PageFrame>
  );
}
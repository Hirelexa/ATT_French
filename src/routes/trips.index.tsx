import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/trip-tokyo.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { TripCard } from "@/components/site/TripCard";
import { TRIPS } from "@/data/trips";

export const Route = createFileRoute("/trips/")({
  head: () => ({
    meta: [
      { title: "Trips — Artchitectours" },
      { name: "description", content: "Architectural trips curated by architects across the world." },
      { property: "og:title", content: "Trips — Artchitectours" },
      { property: "og:description", content: "Architectural trips curated by architects." },
    ],
  }),
  component: TripsIndex,
});

function TripsIndex() {
  return (
    <PageFrame>
      <HeroLayout
        image={hero}
        eyebrow="Trips / Architectural travel"
        title={<>Live the<br/>Architecture</>}
      >
        <CTAButton to="/trips/next-departures">Next Departures</CTAButton>
        <CTAButton href="#destinations">Destinations</CTAButton>
        <CTAButton to="/contact">Create Your Trip</CTAButton>
      </HeroLayout>

      <section id="destinations" className="border-t border-[var(--ink)]">
        <div className="px-6 md:px-10 py-8 border-b border-[var(--ink)] flex items-end justify-between flex-wrap gap-4">
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">All Destinations</h2>
          <span className="text-[11px] tracking-[0.22em] uppercase">{TRIPS.length} trips / 2026</span>
        </div>
        {REGIONS.map((region) => {
          const trips = TRIPS.filter((t) => region.countries.includes(t.country));
          if (!trips.length) return null;
          return (
            <div key={region.name}>
              <div className="px-6 md:px-10 py-3 border-b border-[var(--ink)] bg-[oklch(0.97_0.008_235)]">
                <span className="text-[11px] tracking-[0.22em] uppercase font-bold">{region.name}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {trips.map((t) => (
                  <div key={t.slug} className="border-b border-r border-[var(--ink)]">
                    <TripCard trip={t} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </PageFrame>
  );
}

const REGIONS: { name: string; countries: string[] }[] = [
  { name: "Europe", countries: ["Spain", "Italy", "France", "Finland", "Norway", "Denmark"] },
  { name: "Americas", countries: ["USA", "USA · Canada", "Brazil"] },
  { name: "Asia", countries: ["Japan", "China"] },
  { name: "Africa & Middle East", countries: ["Morocco", "Middle East", "UAE"] },
];
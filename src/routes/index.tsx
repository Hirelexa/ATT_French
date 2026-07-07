import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-architecture.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { MapSection } from "@/components/site/MapSection";
import { CalendarGrid } from "@/components/site/CalendarGrid";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <PageFrame>
      <HeroLayout
        image={hero}
        eyebrow="Since 2010 · Curated by Architects"
        title={<>Travel<br/>Live the<br/>Architecture</>}
      >
        <CTAButton to="/trips/next-departures">Next Departures</CTAButton>
        <CTAButton to="/trips">Destinations</CTAButton>
        <CTAButton to="/contact">Create Your Trip</CTAButton>
      </HeroLayout>
      <MapSection />
      <CalendarGrid />
    </PageFrame>
  );
}

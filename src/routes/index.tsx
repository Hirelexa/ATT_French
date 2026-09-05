import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-architecture.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { BookingHelpDialog } from "@/components/site/BookingHelpDialog";
import { MapSection } from "@/components/site/MapSection";
import { CalendarGrid } from "@/components/site/CalendarGrid";
import { FaqSection } from "@/components/site/FaqSection";
import { HomeChatbot } from "@/components/site/HomeChatbot";
import { MapHighlightProvider } from "@/components/site/MapHighlightContext";
import { fetchTrips, fetchCmsPage, getCmsSection } from "@/lib/api";
import { usePageZoom } from "@/lib/usePageZoom";

const HERO_FALLBACK_TITLE =
  "EXPLORE THE CLASSICS AND THE NEWEST IN ARCHITECTURE FROM ALL OVER THE WORLD.";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [trips, cmsPage, wordpressTrips] = await Promise.all([
      fetchTrips(),
      fetchCmsPage("home"),
      fetchTrips({ source: "wordpress_import" }),
    ]);
    const TEST_SLUGS = new Set([
      "qa-test",
      "hello",
      "hello-2",
      "deposit-trip",
      "tour-test",
    ]);
    const mapTrips = (wordpressTrips.length > 0 ? wordpressTrips : trips).filter(
      (t) =>
        !t.slug.endsWith("-fr") &&
        !t.slug.endsWith("-es") &&
        !TEST_SLUGS.has(t.slug)
    );
    return { trips, mapTrips, cmsPage };
  },
  head: () => ({
    meta: [
      { title: "Artchitectours — Travel: Live the Architecture Worldwide" },
      {
        name: "description",
        content:
          "Artchitectours is a travel agency specialized in architectural trips, curated by architects. Explore scheduled and proposed tours worldwide.",
      },
      { property: "og:title", content: "Artchitectours — Travel: Live the Architecture Worldwide" },
      {
        property: "og:description",
        content:
          "Artchitectours is a travel agency specialized in architectural trips, curated by architects. Explore scheduled and proposed tours worldwide.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { trips, mapTrips, cmsPage } = Route.useLoaderData();
  usePageZoom();
  const heroSection = getCmsSection(cmsPage, "hero");
  const heroTitle = heroSection?.title || HERO_FALLBACK_TITLE;
  const heroImage = heroSection?.imageUrl || hero;
  const mapMarqueeTop = getCmsSection(cmsPage, "map_marquee_top");
  const mapMarqueeBottom = getCmsSection(cmsPage, "map_marquee_bottom");
  const scheduled = getCmsSection(cmsPage, "scheduled_packages");
  const proposed = getCmsSection(cmsPage, "proposed_trips");
  return (
    <PageFrame navCollapsible={false}>
      <section className="relative w-full flex-1 min-h-[560px] sm:min-h-[640px] lg:min-h-[720px] overflow-hidden border-b border-[var(--ink)]">
        <img
          src={heroImage}
          alt="Architectural building"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/50" />
        <div className="absolute top-3 right-3 md:top-4 md:right-4 z-20">
          <BookingHelpDialog trips={trips} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-center text-white uppercase leading-[1.1] tracking-[-0.02em] font-extrabold px-6 max-w-4xl drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
            <span className="text-[24px] sm:text-[32px] md:text-[42px] lg:text-[50px] font-extrabold tracking-tight">
              {heroTitle}
            </span>
          </h1>
        </div>
      </section>
      <MapHighlightProvider>
        <MapSection
          trips={mapTrips}
          topMarquee={mapMarqueeTop?.title ?? undefined}
          bottomMarquee={mapMarqueeBottom?.title ?? undefined}
        />
        <CalendarGrid
          trips={trips}
          scheduledTrips={mapTrips}
          copy={{
            scheduledMarquee: scheduled?.body ?? undefined,
            scheduledHeading: scheduled?.title ?? undefined,
            scheduledSubtitle: scheduled?.subtitle ?? undefined,
            proposedHeading: proposed?.title ?? undefined,
            proposedSubtitle: proposed?.subtitle ?? undefined,
            proposedFooter: proposed?.body ?? undefined,
            proposedLinks: proposed?.items?.map((i) => i.linkUrl ?? undefined),
            proposedItems: proposed?.items,
          }}
        />
      </MapHighlightProvider>
      <FaqSection />
      <HomeChatbot trips={trips} />
    </PageFrame>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-architecture.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { MapSection } from "@/components/site/MapSection";
import { CalendarGrid } from "@/components/site/CalendarGrid";
import { FaqSection } from "@/components/site/FaqSection";
import { MapHighlightProvider } from "@/components/site/MapHighlightContext";
import { fetchTrips, fetchCmsPage, getCmsSection } from "@/lib/api";
import { usePageZoom } from "@/lib/usePageZoom";
import { buildHead } from "@/lib/seo";
import { responsiveImg, SIZES } from "@/lib/images";

const HERO_FALLBACK_TITLE =
  "EXPLORE THE CLASSICS AND THE NEWEST IN ARCHITECTURE FROM ALL OVER THE WORLD.";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [trips, mapTrips, cmsPage] = await Promise.all([
      fetchTrips(),
      fetchTrips({ source: "wordpress_import" }),
      fetchCmsPage("home"),
    ]);
    return { trips, mapTrips, cmsPage };
  },
  head: () =>
    buildHead({
      title: "Architecture Trips Guided by Architects | Artchitectours",
      rawTitle: true,
      description:
        "Architecture trips curated and guided by architects: scheduled group departures and tailor-made itineraries to the world's key buildings, studios and cities.",
      path: "/",
      image: hero,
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
          {...responsiveImg(heroImage, SIZES.full, 1600)}
          alt=""
          width={1600}
          height={1000}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-8">
          <h1 className="text-center text-white uppercase leading-[1.1] tracking-[-0.02em] font-extrabold px-6 max-w-4xl drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
            <span className="text-[24px] sm:text-[32px] md:text-[42px] lg:text-[50px] font-extrabold tracking-tight">
              {heroTitle}
            </span>
          </h1>
          {/* SEO-15: real calls to action in the first viewport */}
          <div className="flex flex-wrap justify-center gap-3 px-6">
            <Link
              to="/trips/next-departures"
              className="bg-[var(--coral)] text-[var(--ink)] border border-[var(--ink)] px-5 py-3 text-xs md:text-sm font-extrabold uppercase tracking-[0.14em] shadow-[2px_2px_0_0_var(--ink)] hover:-translate-y-0.5 transition-transform"
            >
              See next departures
            </Link>
            <Link
              to="/contact"
              hash="form"
              className="bg-[var(--paper)] text-[var(--ink)] border border-[var(--ink)] px-5 py-3 text-xs md:text-sm font-extrabold uppercase tracking-[0.14em] shadow-[2px_2px_0_0_var(--ink)] hover:-translate-y-0.5 transition-transform"
            >
              Plan a group trip
            </Link>
          </div>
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
    </PageFrame>
  );
}

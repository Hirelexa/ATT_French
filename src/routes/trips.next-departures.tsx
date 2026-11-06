import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { fetchTrips } from "@/lib/api";
import { breadcrumbJsonLd, buildHead, graphJsonLd, itemListJsonLd } from "@/lib/seo";
import { responsiveImg, SIZES } from "@/lib/images";

export const Route = createFileRoute("/trips/next-departures")({
  loader: async () => {
    const allOpen = await fetchTrips({ status: "Open" });
    return allOpen.filter((t) => {
      const hasPrice = Boolean(
        t.price && t.price.trim() !== "" && !t.price.toLowerCase().includes("on request"),
      );
      const hasDates = Boolean(
        t.dates && t.dates.trim() !== "" && !t.dates.toLowerCase().includes("on request"),
      );
      return hasPrice && hasDates;
    });
  },
  head: ({ loaderData }) =>
    buildHead({
      title: "Next Departures: Scheduled Architecture Trips",
      description:
        "Upcoming scheduled architecture trips with confirmed dates and prices, guided by architects. Choose a departure and reserve your place.",
      path: "/trips/next-departures",
      jsonLd: graphJsonLd([
        breadcrumbJsonLd([
          { name: "Trips", path: "/trips" },
          { name: "Next departures", path: "/trips/next-departures" },
        ]),
        itemListJsonLd(
          "Next departures",
          (loaderData ?? []).map((t) => ({ name: t.destination, path: `/trips/${t.slug}` })),
        ),
      ]),
    }),
  component: NextDepartures,
});

const M = "NEXT DEPARTURES · NEXT DEPARTURES · NEXT DEPARTURES · NEXT DEPARTURES · NEXT DEPARTURES";

const BADGE_TOPS = ["22%", "58%", "38%", "66%"];

function NextDepartures() {
  const open = Route.useLoaderData();

  return (
    <PageFrame marquee="coral" marqueeMessage={M}>
      <section className="px-6 md:px-10 pt-8 md:pt-10">
        <Breadcrumbs items={[{ name: "Trips", path: "/trips" }, { name: "Next departures" }]} />
        <h1 className="mt-3 text-3xl md:text-5xl font-bold uppercase leading-[0.95]">
          Next departures
        </h1>
        <p className="mt-3 text-sm md:text-base leading-relaxed max-w-2xl font-medium">
          Scheduled architecture trips with confirmed dates and prices, guided by architects. For
          other dates or a private group,{" "}
          <Link to="/contact" hash="form" className="underline font-bold">
            contact us
          </Link>
          .
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 px-6 md:px-10 py-8 md:py-10">
        {open.map((t, i) => {
          const side = i % 2 === 0 ? "right" : "left";
          const top = BADGE_TOPS[i % BADGE_TOPS.length];
          return (
            <Link
              key={t.slug}
              to="/trips/$slug"
              params={{ slug: t.slug }}
              className="group flex flex-col h-full border border-[var(--ink)] bg-[var(--paper)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="bg-[var(--ink)] text-[var(--ink)] px-4 py-3 text-sm md:text-base font-bold uppercase tracking-wide text-center min-h-[4.5rem] flex items-center justify-center border-b border-[var(--ink)]">
                {t.destination}
              </div>
              <div className="relative aspect-[3/5] overflow-hidden border-b border-[var(--ink)] flex-1">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    {...responsiveImg(t.image, SIZES.cardThird)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={500}
                    height={833}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span
                  className={
                    "absolute -translate-y-1/2 z-10 whitespace-nowrap rounded-full bg-[var(--coral)] text-[var(--ink)] border border-[var(--ink)] px-4 py-2 text-sm md:text-base font-bold shadow-sm uppercase " +
                    (side === "right" ? "right-3 md:right-4" : "left-3 md:left-4")
                  }
                  style={{ top }}
                >
                  {`price ${t.price}`}
                </span>
              </div>
              <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-3 text-sm md:text-base font-bold uppercase tracking-wide text-center mt-auto">
                {t.dates}
              </div>
            </Link>
          );
        })}
      </section>
    </PageFrame>
  );
}

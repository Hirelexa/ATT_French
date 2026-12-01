import { createFileRoute, Link } from "@tanstack/react-router";
import { Tag } from "lucide-react";
import { PageFrame } from "@/components/site/PageFrame";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbJsonLd, buildHead, graphJsonLd, itemListJsonLd } from "@/lib/seo";
import { responsiveImg, SIZES } from "@/lib/images";
import { fetchTrips, formatPriceWithSymbolAfter } from "@/lib/api";
import { tripKind, type Trip } from "@/components/site/TripCard";

const MONTH_MAP: Record<string, number> = {
  JAN: 1,
  JANUARY: 1,
  FEB: 2,
  FEBRUARY: 2,
  MAR: 3,
  MARCH: 3,
  APR: 4,
  APRIL: 4,
  MAY: 5,
  JUN: 6,
  JUNE: 6,
  JUL: 7,
  JULY: 7,
  AUG: 8,
  AUGUST: 8,
  SEP: 9,
  SEPTEMBER: 9,
  OCT: 10,
  OCTOBER: 10,
  NOV: 11,
  NOVEMBER: 11,
  DEC: 12,
  DECEMBER: 12,
};

function parseTripStartDate(trip: {
  dates?: string;
  month?: string;
  departures?: Array<{ date: string }>;
}): number {
  if (trip.departures && trip.departures.length > 0) {
    const validTimes = trip.departures
      .map((d) => new Date(d.date).getTime())
      .filter((t) => !isNaN(t));
    if (validTimes.length > 0) return Math.min(...validTimes);
  }
  const text = `${trip.dates || ""} ${trip.month || ""}`.toUpperCase();
  const yearMatch = text.match(/202\d/);
  const year = yearMatch ? parseInt(yearMatch[0], 10) : 2026;

  let monthNum = 12;
  for (const [mName, mVal] of Object.entries(MONTH_MAP)) {
    if (text.includes(mName)) {
      monthNum = mVal;
      break;
    }
  }
  const dayMatch = text.match(/\b([1-3]?[0-9])\b/);
  const day = dayMatch ? parseInt(dayMatch[1], 10) : 1;
  return new Date(year, monthNum - 1, day).getTime();
}

export const Route = createFileRoute("/trips/next-departures")({
  loader: async () => {
    const allTrips = await fetchTrips({});
    const EXCLUDED_NEXT_DEPARTURES_SLUGS = new Set([
      "brazilian-architecture-niemeyer",
      "architecture-of-france",
    ]);

    const filtered = allTrips.filter((t) => {
      if (EXCLUDED_NEXT_DEPARTURES_SLUGS.has(t.slug)) return false;
      const hasDepartures =
        (t.departures && t.departures.length > 0) ||
        Boolean(t.departureDate) ||
        Boolean(t.dates && t.dates.trim() !== "" && !t.dates.toLowerCase().includes("on request"));
      const hasPrice = Boolean(
        t.price && t.price.trim() !== "" && !t.price.toLowerCase().includes("on request"),
      );
      // Open trips only: a Past trip (backend tripType) is never a "next departure".
      const isOpen = tripKind(t) === "open";
      return hasDepartures && hasPrice && isOpen;
    });

    return filtered.sort((a, b) => parseTripStartDate(a) - parseTripStartDate(b));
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

const BADGE_TOPS = ["48%", "18%", "45%", "22%", "52%", "20%"];

function formatTripHeader(trip: { destination?: string; country?: string }) {
  const dest = trip.destination || "";
  const country = trip.country || "";
  if (dest.includes("·")) return dest;
  if (country && country !== "Worldwide" && !dest.toLowerCase().includes(country.toLowerCase())) {
    return `${country} · ${dest}`;
  }
  return dest;
}

function PriceBadge({ trip }: { trip: Trip }) {
  if (!trip.price) return <span>—</span>;
  const trimmed = trip.price.trim();
  const lower = trimmed.toLowerCase();
  if (lower.includes("request") || lower.includes("petición") || lower.includes("demande")) {
    return <span>{trimmed}</span>;
  }

  const currentFormatted = formatPriceWithSymbolAfter(trimmed);
  const originalFormatted = trip.originalPrice
    ? formatPriceWithSymbolAfter(trip.originalPrice)
    : null;
  const hasDiscount = Boolean(originalFormatted && originalFormatted !== currentFormatted);

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="flex items-center gap-1.5 justify-center flex-wrap">
        {hasDiscount && (
          <span className="line-through opacity-75 text-xs sm:text-sm font-semibold tracking-normal text-red-100">
            {originalFormatted}
          </span>
        )}
        <span className="font-extrabold text-sm sm:text-base">{currentFormatted}</span>
      </div>

      {(trip.discountCode || trip.discountInfo) && (
        <div className="mt-1 bg-white text-[var(--coral)] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border border-white/40 shadow-sm flex items-center justify-center gap-1">
          <Tag className="w-3 h-3 text-[var(--coral)] shrink-0" />
          <span>
            {trip.discountCode ? `CODE: ${trip.discountCode}` : ""}
            {trip.discountCode && trip.discountInfo ? " · " : ""}
            {trip.discountInfo ? trip.discountInfo : ""}
          </span>
        </div>
      )}
    </div>
  );
}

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

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-14 px-8 sm:px-12 md:px-14 py-8 md:py-12">
        {open.map((t, i) => {
          const side = i % 2 === 0 ? "right" : "left";
          const top = BADGE_TOPS[i % BADGE_TOPS.length];
          return (
            <Link
              key={t.slug}
              to="/trips/$slug"
              params={{ slug: t.slug }}
              className="group flex flex-col h-full border-2 border-[var(--ink)] bg-[var(--paper)] transition-all duration-300 hover:-translate-y-1 shadow-[3px_3px_0_0_var(--ink)] hover:shadow-[5px_5px_0_0_var(--ink)]"
            >
              <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-center min-h-[3.25rem] flex items-center justify-center border-b border-[var(--ink)] leading-tight">
                {formatTripHeader(t)}
              </div>
              <div className="relative aspect-[3/5] border-b border-[var(--ink)] flex-1">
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
                <div
                  className={
                    "absolute -translate-y-1/2 z-10 whitespace-nowrap rounded-2xl bg-[var(--coral)] text-[var(--ink)] font-extrabold text-sm sm:text-base px-4 py-2 sm:px-5 sm:py-2.5 shadow-lg tracking-wide " +
                    // On phones the badge stays inside the card (it used to stick out
                    // past the screen edge); from sm it straddles the card edge.
                    (side === "right"
                      ? "right-2 sm:right-0 sm:translate-x-1/2"
                      : "left-2 sm:left-0 sm:-translate-x-1/2")
                  }
                  style={{ top }}
                >
                  <PriceBadge trip={t} />
                </div>
              </div>
              <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-center mt-auto leading-tight">
                {t.dates}
              </div>
            </Link>
          );
        })}
      </section>
    </PageFrame>
  );
}

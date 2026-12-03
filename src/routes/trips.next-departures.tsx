import { createFileRoute, Link } from "@tanstack/react-router";
import { Tag } from "lucide-react";
import { PageFrame } from "@/components/site/PageFrame";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbJsonLd, buildHead, graphJsonLd, itemListJsonLd } from "@/lib/seo";
import { responsiveImg, SIZES } from "@/lib/images";
import { fetchTrips, formatPriceWithSymbolAfter } from "@/lib/api";
import type { Trip } from "@/components/site/TripCard";
import { formatDateRangeDMY } from "@/lib/dates";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/trips/next-departures")({
  // Client feedback 02/12 §1.4: only trips with a departure after today
  // (Europe/Madrid), soonest first. The backend filters (`?upcoming=true`) and
  // fetchTrips re-checks the same rule (lib/nextDepartures) — also on the static
  // fallback data. Rendered per request (no edge cache), so a departure drops
  // out of the list the day it leaves.
  loader: () => fetchTrips({ upcoming: true }),
  head: ({ loaderData }) =>
    buildHead({
      title: "Next Departures: Scheduled Architecture Trips",
      description:
        "Upcoming scheduled architecture trips with confirmed departure dates, guided by architects. Choose a departure and reserve your place.",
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
  const upcoming = Route.useLoaderData();

  return (
    <PageFrame marquee="coral" marqueeMessage={M}>
      <section className="px-6 md:px-10 pt-8 md:pt-10">
        <Breadcrumbs items={[{ name: "Trips", path: "/trips" }, { name: "Next departures" }]} />
        <h1 className="mt-3 text-3xl md:text-5xl font-bold uppercase leading-[0.95]">
          Next departures
        </h1>
        <p className="mt-3 text-sm md:text-base leading-relaxed max-w-2xl font-medium">
          Scheduled architecture trips with confirmed departure dates, guided by architects. For
          other dates or a private group,{" "}
          <Link to="/contact" hash="form" className="underline font-bold">
            contact us
          </Link>
          .
        </p>
      </section>

      {upcoming.length === 0 ? (
        <section className="px-6 md:px-10 py-10 md:py-14">
          <div className="max-w-2xl border-2 border-[var(--ink)] bg-[var(--paper)] shadow-[3px_3px_0_0_var(--ink)] px-5 py-6 md:px-8 md:py-8">
            <p className="text-base md:text-lg font-bold">
              {t("nextDepartures.empty", "There are no scheduled departures at the moment.")}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/trips"
                className="bg-[var(--coral)] text-[var(--ink)] border border-[var(--ink)] px-4 py-2.5 text-xs md:text-sm font-extrabold uppercase tracking-[0.14em] shadow-[2px_2px_0_0_var(--ink)]"
              >
                {t("nextDepartures.emptyTrips", "See all our trips")}
              </Link>
              <Link
                to="/contact"
                hash="form"
                className="bg-[var(--paper)] text-[var(--ink)] border border-[var(--ink)] px-4 py-2.5 text-xs md:text-sm font-extrabold uppercase tracking-[0.14em] shadow-[2px_2px_0_0_var(--ink)]"
              >
                {t("nextDepartures.emptyContact", "Ask us about dates")}
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-14 px-8 sm:px-12 md:px-14 py-8 md:py-12">
          {upcoming.map((trip, i) => {
            const side = i % 2 === 0 ? "right" : "left";
            const top = BADGE_TOPS[i % BADGE_TOPS.length];
            return (
              <Link
                key={trip.slug}
                to="/trips/$slug"
                params={{ slug: trip.slug }}
                data-next-departure={trip.nextDepartureDate ?? undefined}
                className="group flex flex-col h-full border-2 border-[var(--ink)] bg-[var(--paper)] transition-all duration-300 hover:-translate-y-1 shadow-[3px_3px_0_0_var(--ink)] hover:shadow-[5px_5px_0_0_var(--ink)]"
              >
                <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-center min-h-[3.25rem] flex items-center justify-center border-b border-[var(--ink)] leading-tight">
                  {formatTripHeader(trip)}
                </div>
                <div className="relative aspect-[3/5] border-b border-[var(--ink)] flex-1">
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      {...responsiveImg(trip.image, SIZES.cardThird)}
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
                    <PriceBadge trip={trip} />
                  </div>
                </div>
                {/* The next departure only (DD/MM/YYYY), never an earlier one. */}
                <div className="bg-[var(--ink)] text-[var(--paper)] px-3 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-center mt-auto leading-tight">
                  <span className="sr-only">
                    {t("nextDepartures.departure", "Next departure")}:{" "}
                  </span>
                  <time dateTime={trip.nextDepartureDate ?? undefined}>
                    {formatDateRangeDMY(trip.nextDepartureDate, trip.nextReturnDate)}
                  </time>
                </div>
              </Link>
            );
          })}
        </section>
      )}
    </PageFrame>
  );
}

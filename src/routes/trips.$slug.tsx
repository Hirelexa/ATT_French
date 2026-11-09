import { useEffect, useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { track } from "@/lib/analytics";
import { PageFrame } from "@/components/site/PageFrame";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { fetchTrip, fetchTrips, isCatalogTrip } from "@/lib/api";
import { TripGridDetail } from "@/components/site/TripGridDetail";
import { PdfLeadButton } from "@/components/site/PdfLeadDialog";
import { getTripStatusLabel, type Trip } from "@/components/site/TripCard";
import { normalizeContinent, slugify } from "@/lib/regions";
import {
  breadcrumbJsonLd,
  buildHead,
  clampText,
  graphJsonLd,
  privateHead,
  tripJsonLd,
  type Crumb,
} from "@/lib/seo";

import { cleanRawMarkup } from "@/lib/sanitizeProgramText";
import { responsiveImg, SIZES } from "@/lib/images";

// Fixed "More departures" set, shown identically on every trip page.
const MORE_DEPARTURES_SLUGS = [
  "architecture-trip-to-helsinki-alvar-aalto",
  "trip-architecture-south-of-france",
  "architecture-trip-to-argentinauruguay",
  "a-journey-through-moroccan-architecture-rabat-casablanca-marrakech",
  "architectural-trip-to-brazil",
];

// Imported WordPress intros start with call-to-action fragments that make poor
// meta descriptions ("Click to download the updated programme…").
const NOISE =
  /(click (here )?to download[^.]*\.?|download the (updated )?programme[^.]*\.?|join us on this journey guided by architects)/gi;

function tripName(trip: Trip): string {
  return cleanRawMarkup(trip.destination).replace(/\s+/g, " ").trim();
}

/** Title that states the intent once ("… Architecture Trip") without repeating it. */
function tripTitle(trip: Trip): string {
  const name = tripName(trip);
  return /\b(trip|tour|journey|workshop|biennale|activities|salone)\b/i.test(name)
    ? name
    : `${name} – Architecture Trip`;
}

function hasRealDates(trip: Trip): boolean {
  return Boolean(trip.dates && !/on request/i.test(trip.dates));
}

function tripDescription(trip: Trip): string | undefined {
  const facts = [
    "Architecture trip guided by architects",
    hasRealDates(trip) ? cleanRawMarkup(trip.dates) : null,
    trip.duration ? cleanRawMarkup(trip.duration) : null,
  ]
    .filter(Boolean)
    .join(" · ");
  const intro = cleanRawMarkup(trip.intro ?? "")
    .replace(NOISE, " ")
    .replace(/\s+/g, " ")
    .trim();
  return clampText(intro ? `${facts}. ${intro}` : `${facts}.`);
}

function regionOf(trip: Trip): Crumb | null {
  const name = normalizeContinent(trip.continent);
  if (!trip.continent || name === "Other") return null;
  return { name, path: `/destinations/${slugify(name)}` };
}

function crumbsFor(trip: Trip): Crumb[] {
  const region = regionOf(trip);
  return [
    { name: "Trips", path: "/trips" },
    ...(region ? [region] : []),
    { name: tripName(trip), path: `/trips/${trip.slug}` },
  ];
}

export const Route = createFileRoute("/trips/$slug")({
  // Trip content is edited live from the CRM, so cached loader data must not be
  // reused across visits — otherwise edits don't show up until a hard refresh.
  staleTime: 0,
  loader: async ({ params }) => {
    const trip = await fetchTrip(params.slug);
    if (!trip) throw notFound();
    const otherTrips = await fetchTrips({ slugs: MORE_DEPARTURES_SLUGS });
    return {
      trip,
      otherTrips: otherTrips.filter((t) => t.slug !== params.slug).slice(0, 4),
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return privateHead("Trip not found");
    const { trip } = loaderData;
    const path = `/trips/${trip.slug}`;
    const description = tripDescription(trip);
    return buildHead({
      title: tripTitle(trip),
      description,
      path,
      image: trip.image,
      imageAlt: tripName(trip),
      jsonLd: graphJsonLd([
        breadcrumbJsonLd(crumbsFor(trip)),
        tripJsonLd({
          path,
          name: tripName(trip),
          description,
          image: trip.image,
          itinerary: (trip.program ?? [])
            .map((d) => cleanRawMarkup(d.title))
            .filter(Boolean)
            .slice(0, 30),
        }),
      ]),
    });
  },
  component: TripDetail,
  notFoundComponent: () => (
    <PageFrame>
      <div className="p-10">
        <h1 className="text-2xl md:text-4xl font-bold uppercase">Trip not found</h1>
        <p className="mt-4 text-sm md:text-base">
          This trip is no longer published.{" "}
          <Link to="/trips" className="underline font-bold">
            Browse all architecture trips
          </Link>{" "}
          or see the{" "}
          <Link to="/trips/next-departures" className="underline font-bold">
            next departures
          </Link>
          .
        </p>
      </div>
    </PageFrame>
  ),
  errorComponent: () => (
    <PageFrame>
      <div className="p-10">
        <h1 className="text-2xl font-bold uppercase">This trip could not be loaded</h1>
        <p className="mt-4 text-sm md:text-base">
          Please try again in a moment, or{" "}
          <Link to="/trips" className="underline font-bold">
            browse all trips
          </Link>
          .
        </p>
      </div>
    </PageFrame>
  ),
});

function TripDetail() {
  const { trip, otherTrips } = Route.useLoaderData();
  const region = regionOf(trip);

  // SEO-21: identifiers only (slug/status), never personal data.
  useEffect(() => {
    track("view_trip", { trip_slug: trip.slug, trip_status: trip.status });
  }, [trip.slug, trip.status]);
  const name = tripName(trip);

  const now = Date.now();
  const validDepartures = (trip.departures ?? []).filter((d) => {
    const t = new Date(d.date).getTime();
    return !Number.isNaN(t) && t >= now;
  });
  const totalSlots = validDepartures.reduce((sum, d) => sum + (d.availableSlots || 0), 0);

  const slotsOrParticipants =
    totalSlots > 0
      ? `${totalSlots} ${totalSlots === 1 ? "SPOT" : "SPOTS"} AVAILABLE`
      : trip.participants
        ? `${trip.participants.toUpperCase()} PARTICIPANTS`
        : "LIMITED GROUP";

  const marqueeLine = [
    trip.destination.toUpperCase(),
    trip.dates ? trip.dates.toUpperCase() : null,
    slotsOrParticipants,
    (trip.highlightsTag ?? "ARCHITECT-LED HIGHLIGHTS").toUpperCase(),
  ]
    .filter(Boolean)
    .join(" · ");
  // Programmed (dated) trips offer the programme as an email-gated download.
  const isProgrammed = !isCatalogTrip(trip) && getTripStatusLabel(trip) !== "Past Trip";
  const [aboutOpen, setAboutOpen] = useState(false);

  const facts = [
    { label: "Destination", value: cleanRawMarkup(trip.country) },
    { label: "Dates", value: cleanRawMarkup(trip.dates) },
    trip.duration ? { label: "Duration", value: cleanRawMarkup(trip.duration) } : null,
    trip.participants ? { label: "Group", value: cleanRawMarkup(trip.participants) } : null,
    { label: "Price", value: cleanRawMarkup(trip.price || "On request") },
    { label: "Status", value: getTripStatusLabel(trip) },
  ].filter((f): f is { label: string; value: string } => Boolean(f && f.value));

  // "About this trip" (Admin → trip wizard → Trip Page). Imported texts start
  // with "Click to download the programme…" — the download button replaces that.
  const introParagraphs = (trip.intro ?? "")
    .split(/\n+/)
    .map((p) => p.replace(NOISE, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const introLong =
    introParagraphs.join(" ").length +
      (trip.customParagraphs ?? []).reduce((n, p) => n + p.title.length + p.content.length, 0) >
    420;

  return (
    <PageFrame>
      {/* Red scrolling marquee strip (decorative; the same facts are in the header below) */}
      <div
        aria-hidden
        className="bg-[var(--coral)] text-[var(--ink)] border-b border-[var(--ink)] overflow-hidden h-[36px] md:h-[42px] flex items-center"
      >
        <div className="marquee-fast text-[12px] md:text-[13px] tracking-[0.22em] uppercase font-bold px-3">
          <span>
            {marqueeLine} · {marqueeLine} ·{" "}
          </span>
          <span>
            {marqueeLine} · {marqueeLine} ·{" "}
          </span>
        </div>
      </div>

      {/* SEO-16 / SEO-17: crawlable header — breadcrumbs, one H1, key facts */}
      <header className="px-4 md:px-8 pt-6 md:pt-8 bg-[var(--paper)]">
        <Breadcrumbs items={crumbsFor(trip).slice(0, -1).concat({ name })} />
        <h1 className="mt-3 text-2xl md:text-4xl font-bold uppercase leading-[1.05] tracking-tight max-w-5xl">
          {name}
        </h1>
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs md:text-sm uppercase tracking-[0.12em]">
          {facts.map((f) => (
            <div key={f.label} className="flex gap-2">
              <dt className="font-medium">{f.label}:</dt>
              <dd className="font-extrabold">{f.value}</dd>
            </div>
          ))}
        </dl>
        {isProgrammed && (
          <div className="mt-4">
            <PdfLeadButton kind="programme" tripSlug={trip.slug} tripName={name} />
          </div>
        )}

        {/* About this trip — the admin's "About this trip" text, shown right
            under the title so it is the first thing visitors read. */}
        {(introParagraphs.length > 0 || (trip.customParagraphs?.length ?? 0) > 0) && (
          <section aria-labelledby="about-trip" className="mt-6 max-w-4xl">
            <h2
              id="about-trip"
              className="text-xs md:text-sm font-extrabold uppercase tracking-[0.16em] text-[var(--ink)]/80"
            >
              About this trip
            </h2>
            <div
              id="about-trip-text"
              className={`mt-2 space-y-3 text-sm md:text-base leading-relaxed ${
                introLong && !aboutOpen ? "line-clamp-4" : ""
              }`}
            >
              {introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {(trip.customParagraphs ?? []).map((cp, i) => (
                <div key={`cp-${i}`} className="pt-1">
                  {cp.title && (
                    <h3 className="text-sm md:text-base font-extrabold uppercase tracking-[0.08em]">
                      {cp.title}
                    </h3>
                  )}
                  {cp.content && <p className="mt-1">{cp.content}</p>}
                </div>
              ))}
            </div>
            {introLong && (
              <button
                type="button"
                aria-expanded={aboutOpen}
                aria-controls="about-trip-text"
                onClick={() => setAboutOpen((v) => !v)}
                className="mt-2 text-xs md:text-sm font-bold uppercase tracking-[0.14em] underline underline-offset-4"
              >
                {aboutOpen ? "Read less" : "Read more"}
              </button>
            )}
          </section>
        )}
      </header>

      {/* Main 3-Column Reference UI Layout */}
      <div className="p-4 md:p-8 bg-[var(--paper)] border-b border-[var(--ink)]">
        {/* key={trip.slug} forces a remount when navigating between trips —
            TripGridDetail seeds its selection state from `trip` only once. */}
        <TripGridDetail key={trip.slug} trip={trip} />
      </div>

      <section className="px-6 md:px-10 py-6 border-b border-[var(--ink)]">
        <p className="flex flex-wrap gap-x-6 gap-y-2 text-xs md:text-sm font-bold uppercase tracking-[0.14em]">
          {region && (
            <Link
              to={region.path as never}
              className="inline-flex min-h-6 items-center underline underline-offset-4"
            >
              More trips: {region.name}
            </Link>
          )}
          <Link
            to="/contact"
            hash="form"
            className="inline-flex min-h-6 items-center underline underline-offset-4"
          >
            Ask about this trip
          </Link>
        </p>
      </section>

      {/* More departures section */}
      <section className="border-t border-[var(--ink)]">
        <div className="px-6 md:px-10 py-8 border-b border-[var(--ink)]">
          <h2 className="text-2xl md:text-4xl font-bold uppercase font-mono">More departures</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {otherTrips.map((t) => (
            <Link
              key={t.slug}
              to="/trips/$slug"
              params={{ slug: t.slug }}
              className="group block border-b border-r border-[var(--ink)]"
            >
              <div className="aspect-[4/5] overflow-hidden border-b border-[var(--ink)]">
                <img
                  {...responsiveImg(t.image, SIZES.card, 480)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={500}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs md:text-sm tracking-[0.14em] uppercase font-mono font-bold">
                <span className="font-bold">{t.destination}</span>
                <span>{t.status ? getTripStatusLabel(t) : t.month}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

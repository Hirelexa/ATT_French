import { useEffect, useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { CTAButton } from "@/components/site/CTAButton";
import { GALLERY_IMAGES } from "@/data/trips";
import { fetchTrip, fetchTrips } from "@/lib/api";
import type { Trip, HotelItem } from "@/components/site/TripCard";

export const Route = createFileRoute("/trips/$slug")({
  loader: async ({ params }) => {
    const trip = await fetchTrip(params.slug);
    if (!trip) throw notFound();
    const otherTrips = await fetchTrips({ exclude: params.slug, limit: 4 });
    return { trip, otherTrips };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Trip not found — Artchitectours" }, { name: "robots", content: "noindex" }] };
    }
    const { trip } = loaderData;
    return {
      meta: [
        { title: `${trip.destination} — Artchitectours` },
        { name: "description", content: `Architectural trip to ${trip.destination}. ${trip.dates}.` },
        { property: "og:title", content: `${trip.destination} — Artchitectours` },
        { property: "og:description", content: `Architectural trip to ${trip.destination}. ${trip.dates}.` },
      ],
    };
  },
  component: TripDetail,
  notFoundComponent: () => (
    <PageFrame><div className="p-10 uppercase tracking-[0.22em]">Trip not found</div></PageFrame>
  ),
  errorComponent: () => (
    <PageFrame><div className="p-10 uppercase tracking-[0.22em]">Something went wrong</div></PageFrame>
  ),
});

const TABS = [
  { id: "program",    label: "PROGRAM" },
  { id: "highlights", label: "HIGHLIGHTS" },
  { id: "hotels",     label: "HOTELS" },
  { id: "price",      label: "PRICE / TERMS" },
  { id: "addons",     label: "ADD ONS" },
] as const;
type TabId = (typeof TABS)[number]["id"];

function TripDetail() {
  const { trip, otherTrips } = Route.useLoaderData();
  const [tab, setTab] = useState<TabId>("program");
  const [heroSrc, setHeroSrc] = useState(trip.image);

  // Reset the preview image whenever the visited trip changes.
  useEffect(() => setHeroSrc(trip.image), [trip.image]);

  // Prefer the trip's own uploaded gallery (We Travel) for the hover-preview effect;
  // only fall back to the generic stock pool when a trip has no gallery of its own.
  const previewPool = trip.gallery && trip.gallery.length > 0 ? trip.gallery : GALLERY_IMAGES;
  const previewDay = (i: number) => setHeroSrc(previewPool[i % previewPool.length]);
  const previewImage = (src?: string | null) => { if (src) setHeroSrc(src); };
  const resetPreview = () => setHeroSrc(trip.image);

  const marqueeLine =
    `${trip.destination.toUpperCase()} · ${trip.dates.toUpperCase()} · ` +
    `${trip.participants ? trip.participants.toUpperCase() + " PARTICIPANTS" : "LIMITED GROUP"} · ` +
    `${(trip.highlightsTag ?? "ARCHITECT-LED HIGHLIGHTS").toUpperCase()}`;

  return (
    <PageFrame>
      {/* Red scrolling marquee strip */}
      <div className="bg-[var(--coral)] text-[var(--paper)] border-b border-[var(--ink)] overflow-hidden h-[36px] md:h-[42px] flex items-center">
        <div className="marquee-fast text-[12px] md:text-[13px] tracking-[0.22em] uppercase font-bold px-3">
          <span>{marqueeLine} · {marqueeLine} · </span>
          <span aria-hidden>{marqueeLine} · {marqueeLine} · </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row border-b border-[var(--ink)]">
        {/* Hero image — swaps preview on day hover */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[620px] lg:w-[42%] xl:w-[46%] shrink-0 border-b lg:border-b-0 lg:border-r border-[var(--ink)] overflow-hidden">
          <img
            key={heroSrc}
            src={heroSrc}
            alt={trip.destination}
            width={1200}
            height={900}
            className="hero-fade w-full h-full object-cover"
          />
          <div className="absolute left-4 top-4 flex flex-col gap-2 max-w-[80%]">
            <span className="inline-block w-fit bg-[var(--coral)] text-[var(--paper)] border border-[var(--ink)] px-3 py-1 text-[10px] tracking-[0.22em] uppercase">
              {trip.status ?? "Open"}
            </span>
            <h1 className="text-[var(--paper)] mix-blend-difference text-2xl md:text-4xl font-bold uppercase leading-[0.95] drop-shadow">
              {trip.destination}
            </h1>
          </div>
        </div>

        {/* Mobile: active panel directly under the hero */}
        <div className="lg:hidden min-w-0 border-b border-[var(--ink)]">
          <TripPanel trip={trip} tab={tab} onDayHover={previewDay} onDayLeave={resetPreview} onImageHover={previewImage} />
        </div>

        {/* Desktop: accordion of section tabs — click one to expand it in place */}
        <div className="hidden lg:flex flex-1 min-w-0 lg:h-[620px]">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <div
                key={t.id}
                className={
                  "flex h-full border-l border-[var(--ink)] first:border-l-0 " +
                  (active ? "flex-1 min-w-0" : "shrink-0")
                }
              >
                <button
                  onClick={() => setTab(t.id)}
                  aria-pressed={active}
                  className={
                    "flex h-full w-[56px] md:w-[64px] shrink-0 items-center justify-center transition-colors " +
                    (active ? "" : "hover:bg-[oklch(0.97_0.008_235)]")
                  }
                >
                  <span
                    className={
                      "flex items-center justify-center px-2 py-4 rounded-[14px] transition-colors " +
                      (active ? "bg-[var(--paleblue)]" : "")
                    }
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    <span className="text-[13px] md:text-[15px] leading-none tracking-[0.05em] uppercase font-extrabold whitespace-nowrap">
                      · {t.label} ·
                    </span>
                  </span>
                </button>

                {active && (
                  <div className="min-w-0 flex-1 h-full overflow-y-auto border-l border-[var(--ink)]">
                    <TripPanel trip={trip} tab={tab} onDayHover={previewDay} onDayLeave={resetPreview} onImageHover={previewImage} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile tabs */}
      <nav className="lg:hidden flex overflow-x-auto border-b border-[var(--ink)]" aria-label="Trip sections mobile">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={
                "shrink-0 px-4 py-3 text-[11px] tracking-[0.22em] uppercase border-r border-[var(--ink)] " +
                (active ? "bg-[var(--paleblue)] font-semibold" : "")
              }
            >
              {t.label}
            </button>
          );
        })}
      </nav>

      {/* More departures */}
      <section className="border-t border-[var(--ink)]">
        <div className="px-6 md:px-10 py-8 border-b border-[var(--ink)]">
          <h2 className="text-2xl md:text-4xl font-bold uppercase">More departures</h2>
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
                <img src={t.image} alt={t.destination} loading="lazy" width={500} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="px-3 py-2 flex items-center justify-between text-[11px] tracking-[0.22em] uppercase">
                <span className="font-bold">{t.destination}</span>
                <span>{t.status ?? t.month}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

function TripPanel({
  trip,
  tab,
  onDayHover,
  onDayLeave,
  onImageHover,
}: {
  trip: Trip;
  tab: TabId;
  onDayHover?: (index: number) => void;
  onDayLeave?: () => void;
  onImageHover?: (src?: string | null) => void;
}) {
  const wrap = "p-6 md:p-10 flex flex-col gap-6 min-h-[620px]";
  const kicker = "text-[11px] tracking-[0.22em] uppercase";

  if (tab === "program") {
    const rows = trip.program ?? [
      { date: "Day 1", title: "Arrival", body: "Welcome and evening walking tour through the city's architectural backbone." },
      { date: "Day 2", title: "Icons",   body: "Technical visits to landmark buildings with architect-led commentary." },
      { date: "Day 3", title: "Studios", body: "Meetings with local practices, urban planning walk, closing dinner." },
    ];
    return (
      <div className={wrap}>
        <div className={kicker}>01 / Program</div>
        {trip.intro && <p className="text-sm md:text-[15px] leading-relaxed">{trip.intro}</p>}
        <div className="grid gap-4">
          {rows.map((r, i) => (
            <div
              key={r.date}
              className="grid grid-cols-1 gap-2 -mx-2 px-2 py-1 rounded-[10px] transition-colors hover:bg-[var(--paleblue)]"
              onMouseEnter={() => onDayHover?.(i)}
              onMouseLeave={() => onDayLeave?.()}
            >
              <span className="inline-block w-fit bg-[var(--coral)] text-[var(--paper)] border border-[var(--ink)] px-3 py-1 text-[11px] tracking-[0.22em] uppercase">
                {r.date}
              </span>
              <div>
                <div className="text-sm uppercase font-bold tracking-[0.05em]">{r.title}</div>
                <p className="text-sm mt-1 leading-relaxed">{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === "highlights") {
    const items = trip.highlights ?? [
      "Private access to landmark buildings",
      "Guided tours led by practicing architects",
      "Meetings with local studios and practices",
      "Curated hotels in architecturally significant properties",
    ];
    return (
      <div className={wrap}>
        <div className={kicker}>02 / Highlights</div>
        <ul className="grid gap-3 text-sm md:text-[15px] leading-relaxed">
          {items.map((h) => (
            <li key={h} className="grid grid-cols-[auto_1fr] gap-3 items-start">
              <span className="mt-1 h-2 w-2 bg-[var(--coral)] inline-block" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (tab === "hotels") {
    const items: HotelItem[] = trip.hotels && trip.hotels.length > 0
      ? trip.hotels
      : [{ title: "Hand-picked design and heritage hotels. En-suite rooms, breakfast included." }];
    return (
      <div className={wrap}>
        <div className={kicker}>03 / Hotels</div>
        <ul className="grid gap-3 text-sm md:text-[15px] leading-relaxed">
          {items.map((h, i) => (
            <li
              key={`${h.title}-${i}`}
              className="border-t border-[var(--ink)] first:border-t-0 -mx-2 px-2 py-3 first:pt-0 rounded-[10px] transition-colors hover:bg-[var(--paleblue)] flex items-start gap-3"
              onMouseEnter={() => (h.image ? onImageHover?.(h.image) : onDayHover?.(i))}
              onMouseLeave={() => onDayLeave?.()}
            >
              {h.image && (
                <img src={h.image} alt={h.title} width={64} height={64} className="w-16 h-16 object-cover shrink-0 border border-[var(--ink)]" />
              )}
              <div className="min-w-0">
                <div className="font-bold uppercase tracking-[0.02em]">{h.title}</div>
                {h.location && <div className="text-[13px] text-[color-mix(in_oklch,var(--ink)_70%,transparent)]">{h.location}</div>}
                {h.price && <div className="text-[13px] mt-0.5">{h.price}</div>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (tab === "price") {
    // The API returns every scheduled departure, including past-dated ones
    // (kept around so the CRM's calendar assignment stays visible even once
    // elapsed) — a customer must never be offered an already-departed date.
    const now = Date.now();
    const bookableDepartures = (trip.departures ?? []).filter((d) => {
      const t = new Date(d.date).getTime();
      return !Number.isNaN(t) && t >= now;
    });
    return (
      <div className={wrap}>
        <div className={kicker}>04 / Price / Terms</div>
        <div className="flex items-baseline gap-4 flex-wrap">
          <div className="inline-block w-fit bg-[var(--coral)] text-[var(--paper)] px-3 py-1 text-4xl md:text-5xl font-bold">{trip.price}</div>
          <div className="text-[11px] tracking-[0.22em] uppercase">per person · {trip.duration ?? "—"}</div>
        </div>
        {trip.bookingConditions && (
          <div>
            <div className={kicker + " mb-2"}>Booking conditions</div>
            <ul className="grid gap-2 text-sm leading-relaxed">
              {trip.bookingConditions.map((b) => <li key={b}>· {b}</li>)}
            </ul>
          </div>
        )}
        {trip.cancellation && (
          <div>
            <div className={kicker + " mb-2"}>Cancellation</div>
            <ul className="grid gap-2 text-sm leading-relaxed">
              {trip.cancellation.map((b) => <li key={b}>· {b}</li>)}
            </ul>
          </div>
        )}

        {bookableDepartures.length > 0 ? (
          <div>
            <div className={kicker + " mb-3"}>Select a departure date</div>
            <div className="grid gap-2 sm:grid-cols-2">
              {bookableDepartures.map((d) => (
                <Link
                  key={d.tourId}
                  to="/book/$slug"
                  params={{ slug: trip.slug }}
                  search={{ date: d.date, tourId: d.tourId }}
                  className="flex items-center justify-between border border-[var(--ink)] px-4 py-3 text-left transition-colors hover:bg-[var(--coral)] hover:text-[var(--paper)]"
                >
                  <span className="text-sm uppercase font-bold tracking-[0.05em]">
                    {new Date(d.date + "T00:00:00").toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" })}
                  </span>
                  <span className="text-[11px] tracking-[0.18em] uppercase">{d.availableSlots} spots left</span>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <CTAButton to="/book/$slug" params={{ slug: trip.slug }}>Book this trip</CTAButton>
          </div>
        )}
      </div>
    );
  }

  // addons
  const inc = trip.included ?? [];
  const notInc = trip.notIncluded ?? [];
  const adds = trip.addons ?? ["Extra nights before or after the trip", "Private airport transfers", "One-to-one architectural photography session"];
  return (
    <div className={wrap}>
      <div className={kicker}>05 / Add Ons</div>
      {inc.length > 0 && (
        <div>
          <div className={kicker + " mb-2"}>Included</div>
          <ul className="grid gap-2 text-sm leading-relaxed">{inc.map((i) => <li key={i}>· {i}</li>)}</ul>
        </div>
      )}
      {notInc.length > 0 && (
        <div>
          <div className={kicker + " mb-2"}>Not included</div>
          <ul className="grid gap-2 text-sm leading-relaxed">{notInc.map((i) => <li key={i}>· {i}</li>)}</ul>
        </div>
      )}
      <div>
        <div className={kicker + " mb-2"}>Add-ons</div>
        <ul className="grid gap-2 text-sm leading-relaxed">{adds.map((i) => <li key={i}>· {i}</li>)}</ul>
      </div>
    </div>
  );
}
import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { TripDetailTabs, TRIP_TABS } from "@/components/site/TripDetailTabs";
import { CTAButton } from "@/components/site/CTAButton";
import { getTrip, TRIPS } from "@/data/trips";

export const Route = createFileRoute("/trips/$slug")({
  loader: ({ params }) => {
    const trip = getTrip(params.slug);
    if (!trip) throw notFound();
    return trip;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Trip not found — Artchitectours" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${loaderData.destination} — Artchitectours` },
        { name: "description", content: `Architectural trip to ${loaderData.destination}. ${loaderData.dates}.` },
        { property: "og:title", content: `${loaderData.destination} — Artchitectours` },
        { property: "og:description", content: `Architectural trip to ${loaderData.destination}. ${loaderData.dates}.` },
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

function TripDetail() {
  const trip = Route.useLoaderData();
  const otherTrips = TRIPS.filter((t) => t.slug !== trip.slug).slice(0, 4);

  return (
    <PageFrame>
      {/* Coral info bar */}
      <div className="bg-[var(--coral)] text-[var(--paper)] border-b border-[var(--ink)] grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--ink)] text-[11px] tracking-[0.22em] uppercase">
        <div className="p-4"><div className="opacity-70">Destination</div><div className="font-bold mt-1">{trip.destination}</div></div>
        <div className="p-4"><div className="opacity-70">Dates</div><div className="font-bold mt-1">{trip.dates}</div></div>
        <div className="p-4"><div className="opacity-70">Participants</div><div className="font-bold mt-1">12 max</div></div>
        <div className="p-4"><div className="opacity-70">Highlights</div><div className="font-bold mt-1">Technical access</div></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] border-b border-[var(--ink)]">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] border-b lg:border-b-0 lg:border-r border-[var(--ink)] overflow-hidden">
          <img src={trip.image} alt={trip.destination} width={1200} height={900} className="w-full h-full object-cover"/>
        </div>

        <div className="relative flex">
          <div className="flex-1 min-w-0">
            <section id="program" className="p-6 md:p-10 border-b border-[var(--ink)] scroll-mt-4">
              <div className="text-[11px] tracking-[0.22em] uppercase mb-3">01 / Program</div>
              <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] mb-6">Day by day</h2>
              {[
                { d: "Jul 3rd", t: "Arrival", body: "Welcome and evening walking tour through the city's architectural backbone." },
                { d: "Jul 4",   t: "Icons",   body: "Technical visits to landmark buildings with private access and architect-led commentary." },
                { d: "Jul 5",   t: "Studios", body: "Meetings with local practices, urban planning walk, closing dinner in a heritage building." },
              ].map((row) => (
                <div key={row.d} className="grid grid-cols-[auto_1fr] gap-4 py-4 border-t border-[var(--ink)]">
                  <span className="inline-flex items-start justify-center border border-[var(--ink)] bg-[var(--paleblue)] px-3 py-1 text-[11px] tracking-[0.22em] uppercase h-fit">{row.d}</span>
                  <div>
                    <div className="text-sm uppercase font-bold tracking-[0.05em]">{row.t}</div>
                    <p className="text-sm mt-1 leading-relaxed">{row.body}</p>
                  </div>
                </div>
              ))}
            </section>

            <section id="highlights" className="p-6 md:p-10 border-b border-[var(--ink)]">
              <div className="text-[11px] tracking-[0.22em] uppercase mb-3">02 / Highlights</div>
              <ul className="grid gap-3 text-sm uppercase tracking-[0.05em]">
                <li>· Private access to landmark buildings</li>
                <li>· Guided tours led by practicing architects</li>
                <li>· Meetings with local studios and practices</li>
                <li>· Curated hotels in architecturally significant properties</li>
              </ul>
            </section>

            <section id="hotels" className="p-6 md:p-10 border-b border-[var(--ink)]">
              <div className="text-[11px] tracking-[0.22em] uppercase mb-3">03 / Hotels</div>
              <p className="text-sm uppercase tracking-[0.05em] leading-relaxed">
                Stays are hand-picked in design and heritage hotels. Rooms are en-suite, breakfast included.
              </p>
            </section>

            <section id="price" className="p-6 md:p-10 border-b border-[var(--ink)]">
              <div className="text-[11px] tracking-[0.22em] uppercase mb-3">04 / Price / Terms</div>
              <div className="flex items-baseline gap-4 flex-wrap">
                <div className="text-4xl md:text-5xl font-bold">{trip.price}</div>
                <div className="text-[11px] tracking-[0.22em] uppercase">per person, double room</div>
              </div>
              <p className="text-sm uppercase tracking-[0.05em] mt-4 leading-relaxed">
                Includes tours, entries, and hotels. Flights not included. 30% deposit at booking.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <CTAButton to="/contact">Book this trip</CTAButton>
              </div>
            </section>

            <section id="addons" className="p-6 md:p-10">
              <div className="text-[11px] tracking-[0.22em] uppercase mb-3">05 / Add Ons</div>
              <ul className="grid gap-3 text-sm uppercase tracking-[0.05em]">
                <li>· Extra nights before/after the trip</li>
                <li>· Private airport transfers</li>
                <li>· One-to-one architectural photography session</li>
              </ul>
            </section>
          </div>

          <TripDetailTabs />
        </div>
      </div>

      {/* Mobile tabs list */}
      <nav className="md:hidden flex overflow-x-auto border-b border-[var(--ink)]">
        {TRIP_TABS.map((t) => (
          <a key={t.id} href={`#${t.id}`} className="shrink-0 px-4 py-3 text-[11px] tracking-[0.22em] uppercase border-r border-[var(--ink)] hover:bg-[var(--paleblue)]">
            {t.label}
          </a>
        ))}
      </nav>

      <section className="border-t border-[var(--ink)]">
        <div className="px-6 md:px-10 py-8 border-b border-[var(--ink)]">
          <h2 className="text-2xl md:text-4xl font-bold uppercase">More departures</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {otherTrips.map((t) => (
            <div key={t.slug} className="border-b border-r border-[var(--ink)]">
              {/* eslint-disable-next-line */}
              <a href={`/trips/${t.slug}`} className="block group">
                <div className="aspect-[4/5] overflow-hidden border-b border-[var(--ink)]">
                  <img src={t.image} alt={t.destination} loading="lazy" width={500} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="px-3 py-2 flex items-center justify-between text-[11px] tracking-[0.22em] uppercase">
                  <span className="font-bold">{t.destination}</span>
                  <span>{t.month}</span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
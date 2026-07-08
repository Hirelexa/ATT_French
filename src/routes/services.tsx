import { createFileRoute, Link } from "@tanstack/react-router";
import img from "@/assets/trip-porto.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";

type ServicesSearch = { service?: string };

export const Route = createFileRoute("/services")({
  validateSearch: (search: Record<string, unknown>): ServicesSearch => ({
    service: typeof search.service === "string" ? search.service : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Travel Services — Artchitectours" },
      { name: "description", content: "Bespoke architectural travel services: group trips, custom itineraries, corporate journeys." },
      { property: "og:title", content: "Travel Services — Artchitectours" },
      { property: "og:description", content: "Bespoke architectural travel services." },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    n: "01",
    id: "group-trips",
    tag: "Educational",
    t: "Group Trips",
    body: "Small-group departures with private access, led by architects. Built for technical architecture schools, universities and postgraduate courses — trips, activities, seminars and events designed around a fixed departure date.",
    details: [
      "Departures for technical architecture schools, universities and postgraduate courses",
      "Small groups, guided throughout by a practicing architect",
      "Private access arranged at landmark buildings and active studios",
      "Fixed dates and pricing — see them on Next Departures",
    ],
    to: "/trips/next-departures" as const,
    enquireLabel: "See next departures",
  },
  {
    n: "02",
    id: "custom-itineraries",
    tag: "Thematic",
    t: "Custom Itineraries",
    body: "Monothematic journeys tailored to a single thread — culture, architecture, art or design — built around your interests and calendar rather than a fixed group departure.",
    details: [
      "Built around a single thread — a movement, a material, an era or a name",
      "Flexible dates, pace and group size, set around your calendar",
      "Research and documentation prepared ahead of the trip",
      "Suited to personal travel, small groups of friends or design collectives",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Start a custom itinerary",
  },
  {
    n: "03",
    id: "corporate",
    tag: "Professional",
    t: "Corporate Journeys",
    body: "Studio trips, client experiences and educational programs for practices, firms and companies across the construction sector — travel, activities, seminars and events for professionals.",
    details: [
      "Studio trips and site visits for architecture and design practices",
      "Client experiences built around a project or a pitch",
      "Seminars, presentations and internal training folded into the itinerary",
      "Organized end-to-end for your business, from logistics to invoicing",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Enquire for your company",
  },
];

const WHAT_WE_HANDLE = [
  "Itinerary advice tailored to the purpose of your trip or guided tour",
  "Room reservations and organization of presentations and seminars",
  "Contacts at destination with renowned architects and designers",
  "Research and documentation of the sites and cities to visit",
  "Full logistics management — transportation, accommodation, support, visas and more",
  "Ticket purchasing for museums and exhibitions",
];

function ServicesPage() {
  const { service: serviceSlug } = Route.useSearch();
  const active = SERVICES.find((s) => s.id === serviceSlug);

  return (
    <PageFrame>
      <HeroLayout
        image={img}
        eyebrow="Travel Services"
        title={<>Design your<br/>Journey</>}
        intro="Artchitectours provides a wide range of services related to architecture tourism — always focused on customer satisfaction, whether we're organizing a tour, a trip, an event or a publication."
      >
        {active ? (
          <Link to="/services" className="text-[11px] tracking-[0.22em] uppercase hover:underline w-fit">
            ← All services
          </Link>
        ) : (
          <>
            <CTAButton to="/trips/next-departures">Group Trips</CTAButton>
            <CTAButton to="/services" search={{ service: "custom-itineraries" }}>Custom Itineraries</CTAButton>
            <CTAButton to="/services" search={{ service: "corporate" }}>Corporate Journeys</CTAButton>
          </>
        )}
      </HeroLayout>

      {active ? (
        <section className="border-b border-[var(--ink)] px-6 md:px-10 py-10 md:py-14">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
            <span className="text-[11px] tracking-[0.22em] uppercase">{active.n} / Service</span>
            <span className="text-[10px] tracking-[0.22em] uppercase border border-[var(--ink)] px-2 py-1">
              {active.tag}
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-3xl">{active.t}</h2>
          <p className="mt-4 text-sm md:text-base leading-relaxed max-w-2xl">{active.body}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 text-sm md:text-[15px] leading-relaxed max-w-4xl">
            {active.details.map((d) => (
              <li key={d} className="grid grid-cols-[auto_1fr] gap-3 items-start">
                <span className="mt-1 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <CTAButton to={active.to} hash={active.hash}>{active.enquireLabel}</CTAButton>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--ink)]">
          {SERVICES.map((s) => (
            <Link
              key={s.n}
              to="/services"
              search={{ service: s.id }}
              className="group p-6 md:p-10 border-b md:border-b-0 md:border-r border-[var(--ink)] last:border-r-0 flex flex-col gap-6 min-h-[320px] transition-colors hover:bg-[var(--paleblue)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] tracking-[0.22em] uppercase">{s.n} / Service</span>
                <span className="text-[10px] tracking-[0.22em] uppercase border border-[var(--ink)] px-2 py-1 shrink-0">
                  {s.tag}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold uppercase leading-[0.95] transition-transform duration-300 ease-out group-hover:-translate-y-1">
                {s.t}
              </h3>
              <p className="text-sm normal-case tracking-normal font-normal leading-relaxed">{s.body}</p>
              <span className="mt-auto inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-bold opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0">
                Learn more <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </section>
      )}

      <section className="border-b border-[var(--ink)] px-6 md:px-10 py-10 md:py-14">
        <div className="text-[11px] tracking-[0.22em] uppercase mb-3">What we handle</div>
        <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] max-w-2xl">
          End‑to‑end, so you can focus on the architecture
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 text-sm md:text-[15px] leading-relaxed max-w-4xl">
          {WHAT_WE_HANDLE.map((item) => (
            <li key={item} className="grid grid-cols-[auto_1fr] gap-3 items-start">
              <span className="mt-1 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}

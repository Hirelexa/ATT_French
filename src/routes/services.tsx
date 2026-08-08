import { createFileRoute, Link } from "@tanstack/react-router";
import img from "@/assets/trip-porto.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { fetchCmsPage, getCmsSection } from "@/lib/api";

type ServicesSearch = { service?: string };

export const Route = createFileRoute("/services")({
  validateSearch: (search: Record<string, unknown>): ServicesSearch => ({
    service: typeof search.service === "string" ? search.service : undefined,
  }),
  loader: () => fetchCmsPage("services"),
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
    body: "Educational trips for students, run in collaboration with prestigious architecture universities worldwide — routes designed to be formative and fun, at a lower cost than our professional trips, with programs that qualify for university credits.",
    details: [
      "Agreements with universities for travel programs valid as academic credits",
      "Planned side by side with the group's own teacher for a perfect itinerary",
      "Youth hostels or pensions used where possible, and coach travel over flights on long routes, to keep costs down",
      "Free to follow our proposed route or set your own, under our advice",
    ],
    to: "/trips/next-departures" as const,
    enquireLabel: "See next departures",
  },
  {
    n: "02",
    id: "custom-itineraries",
    tag: "Thematic",
    t: "Custom Itineraries",
    body: "Exclusive trips on a single theme — oenology, painting, sculpture, urban art, graffiti, blues and jazz, classical music — in the world's most relevant destination for that theme, without losing sight of the architecture, art and design in every city visited.",
    details: [
      "Themes include oenology, painting, sculpture, urban art, graffiti, blues and jazz, and classical music",
      "Meetings with renowned professionals, artists and specialists — visiting their wineries, workshops and offices",
      "Join a scheduled departure or arrange your own route to suit you",
      "Local experts reserve tickets to museums and current events and handle the full itinerary",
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
    body: "Travel and guided tours designed for professionals, in collaboration with architects' associations and private companies — configured as seminars-workshops for professional training, and as part of a company's own marketing and client-relations strategy.",
    details: [
      "Tailor-made itineraries for architects' associations and private companies",
      "Seminars and workshops that update professionals' work systems, with meetings between experts",
      "Strengthens client relationships — a shared trip is part of a company's marketing strategy",
      "Built for groups from different fields starting to work together on a shared project",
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
  const cmsPage = Route.useLoaderData();
  const heroCms = getCmsSection(cmsPage, "hero");
  const active = SERVICES.find((s) => s.id === serviceSlug);
  const activeCms = active ? getCmsSection(cmsPage, active.id) : undefined;
  const activeTitle = activeCms?.title || active?.t;
  const activeBody = activeCms?.body || active?.body;
  const activeDetails = activeCms?.items?.length ? activeCms.items.map((i) => i.title || "") : active?.details;
  const handleCms = getCmsSection(cmsPage, "what_we_handle");
  const handleItems = handleCms?.items?.length ? handleCms.items.map((i) => i.title || "") : WHAT_WE_HANDLE;

  return (
    <PageFrame>
      <HeroLayout
        image={img}
        eyebrow={heroCms?.subtitle || "Travel Services"}
        title={<>{(heroCms?.title || "Design your\nJourney").split("\n").map((line, i, arr) => (
          <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
        ))}</>}
        intro={heroCms?.body || "Artchitectours provides a wide range of services related to architecture tourism — always focused on customer satisfaction, whether we're organizing a tour, a trip, an event or a publication."}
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
          {activeCms?.imageUrl && (
            <img src={activeCms.imageUrl} alt={activeTitle} className="w-full max-w-3xl aspect-video object-cover border border-[var(--ink)] mb-6" />
          )}
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-3xl">{activeTitle}</h2>
          <p className="mt-4 text-sm md:text-base leading-relaxed max-w-2xl">{activeBody}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 text-sm md:text-[15px] leading-relaxed max-w-4xl">
            {(activeDetails || []).map((d) => (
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
          {SERVICES.map((s) => {
            const cms = getCmsSection(cmsPage, s.id);
            return (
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
                {cms?.imageUrl && (
                  <img
                    src={cms.imageUrl}
                    alt={cms?.title || s.t}
                    className="w-full aspect-video object-cover border border-[var(--ink)]"
                  />
                )}
                <h3 className="text-2xl md:text-3xl font-bold uppercase leading-[0.95] transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  {cms?.title || s.t}
                </h3>
                <p className="text-sm normal-case tracking-normal font-normal leading-relaxed">{cms?.body || s.body}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-bold opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0">
                  Learn more <span aria-hidden>→</span>
                </span>
              </Link>
            );
          })}
        </section>
      )}

      <section className="border-b border-[var(--ink)] px-6 md:px-10 py-10 md:py-14">
        <div className="text-[11px] tracking-[0.22em] uppercase mb-3">{handleCms?.subtitle || "What we handle"}</div>
        <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] max-w-2xl">
          {handleCms?.title || "End‑to‑end, so you can focus on the architecture"}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 text-sm md:text-[15px] leading-relaxed max-w-4xl">
          {handleItems.map((item) => (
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

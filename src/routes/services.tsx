import { createFileRoute, Link } from "@tanstack/react-router";
import studentTripsImg from "@/assets/student_trips.jpg";
import tailorMadeImg from "@/assets/tailor_made_trips.jpg";
import architectureTripImg from "@/assets/architecture_trip.jpg";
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
      { title: "Student Trips for Groups — Artchitectours" },
      { name: "description", content: "Educational trips designed for students in collaboration with the most prestigious universities of architecture." },
      { property: "og:title", content: "Student Trips for Groups — Artchitectours" },
      { property: "og:description", content: "Educational trips designed for students in collaboration with the most prestigious universities of architecture." },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    n: "01",
    id: "group-trips",
    tag: "Educational",
    t: "Student trips for groups",
    image: studentTripsImg,
    heroEyebrow: "Architecture Travel Services · Educational",
    heroTitle: "Student trips\nfor groups",
    heroIntro:
      "Educational trips designed for students in collaboration with the most prestigious universities of architecture.",
    body: "Educational trips designed for students in collaboration with the most prestigious universities of architecture — combining rigorous academic study with budget-conscious travel, youth accommodation, and university credits.",
    details: [
      "Agreements with universities for travel programs valid as university academic credits",
      "Planned side by side with the group's teacher in charge for a perfect planning of the trip",
      "Youth hostels or pensions used for accommodation, and coach travel to optimize student budgets",
      "Free to follow our proposed route or establish your own custom itinerary under expert guidance",
      "Organization of presentations, seminars, and meetings with local architects and designers",
      "Integral logistics management including transport, accommodation, support, visas, and museum tickets",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Contact Us",
  },
  {
    n: "02",
    id: "custom-itineraries",
    tag: "Thematic",
    t: "Custom Itineraries",
    image: tailorMadeImg,
    heroEyebrow: "Architecture Travel Services · Thematic",
    heroTitle: "Custom\nItineraries",
    heroIntro:
      "Exclusive trips tailored around specific themes — oenology, painting, sculpture, urban art, graffiti, music, and design — in the world's most relevant cultural destinations without losing sight of architectural mastery.",
    body: "Exclusive trips on a single theme — oenology, painting, sculpture, urban art, graffiti, blues and jazz, classical music — in the world's most relevant destination for that theme, without losing sight of the architecture, art and design in every city visited.",
    details: [
      "Themes include oenology, painting, sculpture, urban art, graffiti, blues and jazz, and classical music",
      "Meetings with renowned professionals, artists and specialists — visiting their wineries, workshops and offices",
      "Join a scheduled departure or arrange your own route to suit your organization or group",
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
    image: architectureTripImg,
    heroEyebrow: "Architecture Travel Services · Professional",
    heroTitle: "Corporate\nJourneys",
    heroIntro:
      "Travel and guided tours designed for professionals in collaboration with architects' associations, institutions, and private companies — configured as seminar-workshops and premium client experiences.",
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

const WE_TAKE_CARE_OF_ITEMS = [
  "Advice on the best itinerary according to the purpose of the trip or guided tour.",
  "Reservation of rooms and organization of presentations and seminars.",
  "Contacts at destination with renowned architects and designers.",
  "Research and documentation of the sites and cities to visit.",
  "Integral management of the logistics of the trip (Transportation, accommodation, support, visas, etc …)",
  "Purchase tickets at museums, concerts and exhibitions.",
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

  // Active Hero Configuration
  const isStudentTrips = active?.id === "group-trips";
  const heroImage = active ? active.image : (heroCms?.imageUrl || img);
  const heroEyebrow = active ? active.heroEyebrow : (heroCms?.subtitle || "Travel Services");
  const heroTitleText = active ? active.heroTitle : (heroCms?.title || "Design your\nJourney");
  const heroIntroText = active ? active.heroIntro : (heroCms?.body || "Artchitectours provides a wide range of services related to architecture tourism — always focused on customer satisfaction, whether we're organizing a tour, a trip, an event or a publication.");

  return (
    <PageFrame>
      <HeroLayout
        image={heroImage}
        eyebrow={heroEyebrow}
        title={
          <>
            {heroTitleText.split("\n").map((line, i, arr) => (
              <span key={i}>
                {line}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </>
        }
        intro={heroIntroText}
      >
        {active && (
          <Link to="/services" className="text-[11px] tracking-[0.22em] uppercase hover:underline w-fit">
            ← All services
          </Link>
        )}
      </HeroLayout>

      {active ? (
        <>
          {/* Main Detail Section */}
          <section className="border-b border-[var(--ink)] px-6 md:px-10 py-10 md:py-14">
            <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
              <span className="text-[11px] tracking-[0.22em] uppercase">{active.n} / Service</span>
              <span className="text-[10px] tracking-[0.22em] uppercase border border-[var(--ink)] px-2 py-1">
                {active.tag}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-3xl">{activeTitle}</h2>

            {/* Student Trips specific rich client content */}
            {isStudentTrips ? (
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Column: Narrative, Academic Credits & Curriculum (7 cols) */}
                <div className="lg:col-span-7 space-y-6 text-sm md:text-base leading-relaxed">
                  <p>
                    Travel and end-of-course activities, inter-university collaboration, end-of-course for Technical Architecture Schools, Universities, and Postgraduate Courses.
                  </p>

                  <p>
                    Student trips in collaboration with the most prestigious universities of architecture.
                  </p>

                  <p>
                    Travel where to learn and have fun, thanks to the routes and the organization of a young and dynamic staff that is able to make the trip more pleasant in all aspects. The proposed itineraries are like the professionals, but with a lower expenditure on hotels, travel and diets.
                  </p>

                  <p>
                    Proposals to achieve the highest level of student achievement; The choice of youth hostels or pensions for accommodation, flying at Low Cost or avoiding the plane if not necessary, using the coach whenever possible.
                  </p>

                  <p>
                    You are free to follow our advice or establish your own route, under our advice, to achieve the formative objectives your group needs.
                  </p>

                  {/* 2 Feature Callout Blocks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[var(--ink)] py-6">
                    <div className="p-5 bg-[var(--paleblue)]/40 border border-[var(--ink)]">
                      <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral)] block mb-2">
                        Academic Credits
                      </span>
                      <p className="font-medium text-sm md:text-[15px]">
                        We have agreements with universities for these student trips valid as university credits.
                      </p>
                    </div>
                    <div className="p-5 bg-[var(--paper)] border border-[var(--ink)]">
                      <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--ink)]/70 block mb-2">
                        Teacher Collaboration
                      </span>
                      <p className="font-medium text-sm md:text-[15px]">
                        We work side by side with the teacher in charge of the group for a perfect planning of the trip.
                      </p>
                    </div>
                  </div>

                  {/* Additional Curriculum & Educational Program Notes */}
                  <div className="space-y-4 pt-2">
                    <p>
                      The tour, trip or activity, can be part of an educational itinerary. The study trips of technical schools of architecture and universities fall within the curriculum of the course valued with credits valid for the achievement of the career of architecture or engineering.
                    </p>

                    <p>
                      We organized events and seminars for architectural universities where participation in the different parts of the program provided study credits.
                    </p>

                    <p>
                      If a university wants to organize an intensive excursion for students or an educational trip, we can offer cheap options with overnight stays in hostels or changing the plane by bus when possible.
                    </p>
                  </div>

                  <div className="pt-4">
                    <CTAButton to={active.to} hash={active.hash}>{active.enquireLabel}</CTAButton>
                  </div>
                </div>

                {/* Right Column: "We take care of:" Services Card & Photo Box (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-6 md:p-8 border border-[var(--ink)] bg-[var(--paper)] flex flex-col gap-5">
                    <div>
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] block mb-1">
                        Full Scope
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold uppercase">We take care of:</h3>
                    </div>
                    <ul className="grid gap-3 text-sm leading-relaxed">
                      {WE_TAKE_CARE_OF_ITEMS.map((item, i) => (
                        <li key={i} className="grid grid-cols-[auto_1fr] gap-3 items-start p-3 bg-[var(--paleblue)]/30 border border-[var(--ink)]/30">
                          <span className="mt-1.5 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Student Trips Photo & Consultation Card */}
                  <div className="border border-[var(--ink)] overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
                    <div className="aspect-[16/9] overflow-hidden border-b border-[var(--ink)]">
                      <img
                        src={studentTripsImg}
                        alt="Student Trips for Groups"
                        loading="lazy"
                        width={600}
                        height={338}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-3">
                      <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral)]">
                        Bespoke Architecture Itineraries
                      </span>
                      <h4 className="text-lg font-bold uppercase leading-tight">
                        Plan Your Student Tour
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--paper)]/80">
                        Contact our team to establish your customized route, accommodation options, and academic study credits.
                      </p>
                      <div className="pt-2">
                        <CTAButton to="/contact" hash="form">Request a Quote</CTAButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-sm md:text-base leading-relaxed">{activeBody}</p>
                  <ul className="grid gap-3 sm:grid-cols-2 text-sm md:text-[15px] leading-relaxed">
                    {(activeDetails || []).map((d) => (
                      <li key={d} className="grid grid-cols-[auto_1fr] gap-3 items-start p-4 border border-[var(--ink)] bg-[var(--paper)]">
                        <span className="mt-1 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <CTAButton to={active.to} hash={active.hash}>{active.enquireLabel}</CTAButton>
                  </div>
                </div>
                <div className="lg:col-span-5 border border-[var(--ink)] overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
                  <div className="aspect-[16/10] overflow-hidden border-b border-[var(--ink)]">
                    <img
                      src={active.image}
                      alt={active.t}
                      loading="lazy"
                      width={600}
                      height={375}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral)]">
                      {active.tag} Service
                    </span>
                    <h4 className="text-lg font-bold uppercase leading-tight">
                      {active.t}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--paper)]/80">
                      Tailor-made architectural programs organized with certified specialists and local access.
                    </p>
                    <div className="pt-2">
                      <CTAButton to={active.to} hash={active.hash}>{active.enquireLabel}</CTAButton>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </>
      ) : (
        /* All Services 3-Column Grid Overview */
        <section className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--ink)]">
          {SERVICES.map((s) => {
            const cms = getCmsSection(cmsPage, s.id);
            return (
              <Link
                key={s.n}
                to="/services"
                search={{ service: s.id }}
                className="group border-b md:border-b-0 md:border-r border-[var(--ink)] last:border-r-0 flex flex-col min-h-[420px] transition-colors hover:bg-[var(--paleblue)]"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[var(--ink)] relative">
                  <img
                    src={s.image}
                    alt={s.t}
                    loading="lazy"
                    width={600}
                    height={375}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 text-[10px] tracking-[0.22em] uppercase bg-[var(--paper)] border border-[var(--ink)] px-2 py-1 font-bold">
                    {s.tag}
                  </span>
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col gap-4 justify-between">
                  <div>
                    <span className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] block mb-1">
                      {s.n} / Service
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold uppercase leading-tight transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                      {cms?.title || s.t}
                    </h3>
                    <p className="mt-3 text-xs md:text-sm normal-case tracking-normal font-normal leading-relaxed text-[var(--ink)]/80">
                      {cms?.body || s.body}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-bold pt-4 border-t border-[var(--ink)]/20">
                    View Details <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </section>
      )}

      {/* What We Handle Section */}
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

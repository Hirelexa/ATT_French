import { createFileRoute, Link } from "@tanstack/react-router";
import studentTripsImg from "@/assets/student_trips.jpg";
import tailorMadeImg from "@/assets/tailor_made_trips.jpg";
import architectureTripImg from "@/assets/architecture_trip.jpg";
import img from "@/assets/trip-porto.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { fetchCmsPage, getCmsSection } from "@/lib/api";
import { breadcrumbJsonLd, buildHead, graphJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

// Each service view is a distinct, linkable page (old URLs such as
// /architecture-travel-services/student-trips/ 301 here), so each gets its own
// title, description and self-canonical including ?service=.
const SERVICE_SEO: Record<string, { title: string; description: string; crumb: string }> = {
  "group-trips": {
    title: "Architecture Student Trips for University Groups",
    description:
      "Educational architecture trips for students, planned with universities and teachers: academic credits, budget accommodation, visits and meetings with local architects.",
    crumb: "Student trips",
  },
  "custom-itineraries": {
    title: "Tailor-Made Architecture Trips and Custom Itineraries",
    description:
      "Tailor-made architecture trips for groups and individuals: itinerary design, documentation, meetings with architects and full travel logistics.",
    crumb: "Custom itineraries",
  },
  corporate: {
    title: "Corporate Architecture Journeys and Professional Seminars",
    description:
      "Architecture trips for companies and professional groups: seminars, client relations and team journeys built around architecture and design.",
    crumb: "Corporate journeys",
  },
};

type ServicesSearch = { service?: string };

export const Route = createFileRoute("/services")({
  validateSearch: (search: Record<string, unknown>): ServicesSearch => ({
    service: typeof search.service === "string" ? search.service : undefined,
  }),
  loaderDeps: ({ search }) => ({ service: search.service }),
  loader: async ({ deps }) => ({ cmsPage: await fetchCmsPage("services"), service: deps.service }),
  head: ({ loaderData }) => {
    const active = SERVICE_SEO[loaderData?.service ?? ""];
    const path = active ? `/services?service=${loaderData?.service}` : "/services";
    return buildHead({
      title: active?.title ?? "Architecture Travel Services for Groups and Companies",
      description:
        active?.description ??
        "Architecture travel services: student trips for universities, custom itineraries for professional groups and corporate journeys, designed by architects.",
      path,
      jsonLd: graphJsonLd([
        breadcrumbJsonLd([
          { name: "Travel services", path: "/services" },
          ...(active ? [{ name: active.crumb, path }] : []),
        ]),
      ]),
    });
  },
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
    image: architectureTripImg,
    heroEyebrow: "Architecture Travel Services · Thematic",
    heroTitle: "Custom\nItineraries",
    heroIntro:
      "We organize your architecture trip, tour, activities, seminars and events for professionals and construction sector or art and design related organizations.",
    body: "We organize your architecture trip, tour, activities, seminars and events for professionals and construction sector or art and design related organizations — itineraries tailor made for each client.",
    details: [
      "Travel and guided tours designed and directed to professionals, in collaboration with architect’s associations and private companies.",
      "The routes and trips are configured as seminars-workshops for the training of professionals.",
      "The high adaptation level of the proposals made by local architects makes successful our study trips for professionals.",
      "A well planned architecture trip can be part of the marketing strategy of a company both public and private.",
      "Architects and town planners update their work systems through seminars and meetings with other experts.",
      "We prepare your architecture trip for your group according their interests; our itineraries are tailor made for each client.",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Contact us and get a quotation for your trip now!",
  },
  {
    n: "03",
    id: "corporate",
    tag: "Professional",
    t: "Corporate Journeys",
    image: tailorMadeImg,
    heroEyebrow: "Architecture Travel Services · Professional",
    heroTitle: "Corporate\nJourneys",
    heroIntro:
      "In Artchitectours we have a wide experience in organizing tailor made trips and activities for groups and individuals; always focused on architecture and art.",
    body: "In Artchitectours we have a wide experience in organizing tailor made trips and activities for groups and individuals; always focused on architecture and art. We provide a wide variety of services. Always taking care of the quality at a reasonable cost.",
    details: [
      "Advice on the best itinerary according to the purpose of the trip or guided tour.",
      "Research and documentation of the sites and cities to visit.",
      "Reservation of rooms and organization of presentations and seminars.",
      "Contacts at destination with renowned architects and designers.",
      "Integral management of the logistics of the trip (Transportation, accommodation, support, visas, etc …)",
      "Purchase tickets at museums, concerts and exhibitions.",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Contact Us",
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

const CUSTOM_ITINERARIES_ITEMS = [
  "Advice on the best itinerary according to the purpose of the trip or guided tour.",
  "Seminars, workshops and training for architects, urban planners and professionals.",
  "Meetings and dialogue with renowned local architects and designers.",
  "Strategic corporate networking and client relationship-building journeys.",
  "Integral management of logistics (Transportation, accommodation, support, visas, etc.).",
  "Tailor-made itineraries configured for your group according to your interests.",
];

const STUDENT_NARRATIVE = [
  "Travel and end-of-course activities, inter-university collaboration, end-of-course for Technical Architecture Schools, Universities, and Postgraduate Courses.",
  "Student trips in collaboration with the most prestigious universities of architecture.",
  "Travel where to learn and have fun, thanks to the routes and the organization of a young and dynamic staff that is able to make the trip more pleasant in all aspects. The proposed itineraries are like the professionals, but with a lower expenditure on hotels, travel and diets.",
  "Proposals to achieve the highest level of student achievement; The choice of youth hostels or pensions for accommodation, flying at Low Cost or avoiding the plane if not necessary, using the coach whenever possible.",
  "You are free to follow our advice or establish your own route, under our advice, to achieve the formative objectives your group needs.",
];
const STUDENT_CALLOUTS = [
  {
    title: "Academic Credits",
    body: "We have agreements with universities for these student trips valid as university credits.",
  },
  {
    title: "Teacher Collaboration",
    body: "We work side by side with the teacher in charge of the group for a perfect planning of the trip.",
  },
];
const STUDENT_EXTRA = [
  "The tour, trip or activity, can be part of an educational itinerary. The study trips of technical schools of architecture and universities fall within the curriculum of the course valued with credits valid for the achievement of the career of architecture or engineering.",
  "We organized events and seminars for architectural universities where participation in the different parts of the program provided study credits.",
  "If a university wants to organize an intensive excursion for students or an educational trip, we can offer cheap options with overnight stays in hostels or changing the plane by bus when possible.",
];

const CUSTOM_NARRATIVE = [
  "Travel and guided tours designed and directed to professionals, in collaboration with architect’s associations and private companies.",
  "The routes and trips are configured as seminars-workshops for the training of professionals.",
  "The high adaptation level of the proposals made by local architects, with the utmost care for all logistical issues, makes successful our study trips for professionals.",
];
const CUSTOM_CALLOUTS = [
  {
    title: "Marketing & Relations",
    body: "A well planned architecture trip can be part of the marketing strategy of a company both public and private. It is an opportunity to solidify relations with the client, introducing the values that the company considers important. Shared experiences encourage a future commitment to cooperation. Customer orientation is an important part of the tour or trip.",
  },
  {
    title: "Professional Seminars",
    body: "Architects and town planners update their work systems through seminars, and in this case the tour or travel program would focus on a particular topic that would include meetings with other experts.",
  },
];
const CUSTOM_EXTRA = [
  "People who travel together learn to know each other. This provides direct benefits when a group of professionals from different fields begin to work together on a large project. A group of this type wants to meet experts and see projects of great quality. Meetings are an integral part of the program. We can also promote participation in dialogue between parties with various methods of interaction.",
  "Be a part of one of the experiences that Artchitectours offers. We prepare your architecture trip for your group according their interests; our itineraries are tailor made for each client.",
];

const CORPORATE_NARRATIVE = [
  "In Artchitectours we have a wide experience in organizing tailor made trips and activities for groups and individuals; always focused on architecture and art.",
  "We provide a wide variety of services. Always taking care of the quality at a reasonable cost.",
  "Among our clients we can find schools, universities, associations and individuals.",
];
const CORPORATE_COLLECTIVES = [
  {
    title: "Groups of students",
    body: "Trips, activities, seminars and events for Technical Architecture Schools, Universities, and Postgraduate Courses.",
    target: "group-trips",
  },
  {
    title: "Professional Groups",
    body: "Travel, activities, seminars and events aimed at professionals, schools and companies in the construction sector or related to art and design.",
    target: "custom-itineraries",
  },
  {
    title: "Individuals",
    body: "Travel, activities, seminars and monothematic events for professionals or lovers of architecture, art and design.",
    target: "custom-itineraries",
  },
];

function ServicesPage() {
  const { service: serviceSlug } = Route.useSearch();
  const { cmsPage } = Route.useLoaderData();
  const heroCms = getCmsSection(cmsPage, "hero");
  const active = SERVICES.find((s) => s.id === serviceSlug);
  const activeCms = active ? getCmsSection(cmsPage, active.id) : undefined;
  const activeTitle = activeCms?.title || active?.t;
  const activeBody = activeCms?.body || active?.body;
  const activeDetails = activeCms?.items?.length
    ? activeCms.items.map((i) => i.title || "")
    : active?.details;
  const handleCms = getCmsSection(cmsPage, "what_we_handle");
  const handleItems = handleCms?.items?.length
    ? handleCms.items.map((i) => i.title || "")
    : WHAT_WE_HANDLE;

  // Per-service CMS overrides (narrative paragraphs, callout boxes, "we take
  // care of" bullets, CTA card text, and — for Corporate — collective cards).
  // Falls back to the hardcoded copy below when a section hasn't been
  // filled in yet in the admin CMS.
  const activeId = active?.id;
  const narrativeCms = activeId ? getCmsSection(cmsPage, `${activeId}_narrative`) : undefined;
  const calloutsCms = activeId ? getCmsSection(cmsPage, `${activeId}_callouts`) : undefined;
  const extraCms = activeId ? getCmsSection(cmsPage, `${activeId}_extra`) : undefined;
  const careCms = activeId ? getCmsSection(cmsPage, `${activeId}_care`) : undefined;
  const ctaCms = activeId ? getCmsSection(cmsPage, `${activeId}_cta`) : undefined;
  const collectivesCms = activeId ? getCmsSection(cmsPage, `${activeId}_collectives`) : undefined;

  const narrativeParagraphs = narrativeCms?.body?.trim()
    ? narrativeCms.body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : undefined;
  const extraParagraphs = extraCms?.body?.trim()
    ? extraCms.body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : undefined;
  const callouts = calloutsCms?.items?.length ? calloutsCms.items : undefined;
  const careItems = careCms?.items?.length ? careCms.items.map((i) => i.title || "") : undefined;
  const ctaEyebrow = ctaCms?.subtitle;
  const ctaHeading = ctaCms?.title;
  const ctaBody = ctaCms?.body;
  const collectiveItems = collectivesCms?.items?.length ? collectivesCms.items : undefined;
  const collectivesHeading = collectivesCms?.title;

  // Active Hero Configuration
  const isStudentTrips = active?.id === "group-trips";
  const isCustomItineraries = active?.id === "custom-itineraries";
  const isCorporate = active?.id === "corporate";
  const heroImage = active ? active.image : heroCms?.imageUrl || img;
  const heroEyebrow = active ? active.heroEyebrow : heroCms?.subtitle || "Travel Services";
  const heroTitleText = active ? active.heroTitle : heroCms?.title || "Design your\nJourney";
  const heroIntroText = active
    ? active.heroIntro
    : heroCms?.body ||
      "Artchitectours provides a wide range of services related to architecture tourism — always focused on customer satisfaction, whether we're organizing a tour, a trip, an event or a publication.";

  return (
    <PageFrame>
      {active && (
        <div className="relative w-full overflow-hidden border-b border-[var(--ink)] bg-[var(--paper)]">
          <img
            src={activeCms?.imageUrl || active.image}
            alt={activeTitle || active.t}
            className="w-full h-auto max-h-[85vh] block"
          />
        </div>
      )}

      {active ? (
        <>
          {/* Main Detail Section */}
          <section className="border-b border-[var(--ink)] px-6 md:px-10 py-10 md:py-14">
            <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
              <span className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]">
                {active.n} / Service
              </span>
              <span className="text-xs font-bold tracking-[0.14em] uppercase border border-[var(--ink)] px-2.5 py-1">
                {active.tag}
              </span>
            </div>
            <Breadcrumbs
              className="mb-4"
              items={[
                { name: "Travel services", path: "/services" },
                { name: SERVICE_SEO[active.id]?.crumb ?? active.t },
              ]}
            />
            <h1 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-3xl">
              {activeTitle}
            </h1>

            {/* Student Trips specific rich client content */}
            {isStudentTrips ? (
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Column: Narrative, Academic Credits & Curriculum (7 cols) */}
                <div className="lg:col-span-7 space-y-6 text-sm md:text-base leading-relaxed">
                  {(narrativeParagraphs || STUDENT_NARRATIVE).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {/* 2 Feature Callout Blocks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[var(--ink)] py-6">
                    {(callouts || STUDENT_CALLOUTS).map((c, i) => (
                      <div
                        key={i}
                        className={
                          i === 0
                            ? "p-5 bg-[var(--paleblue)]/40 border border-[var(--ink)]"
                            : "p-5 bg-[var(--paper)] border border-[var(--ink)]"
                        }
                      >
                        <span
                          className={
                            i === 0
                              ? "text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral-ink)] block mb-2"
                              : "text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--ink)]/70 block mb-2"
                          }
                        >
                          {c.title}
                        </span>
                        <p className="font-medium text-sm md:text-[15px]">{c.body}</p>
                      </div>
                    ))}
                  </div>

                  {/* Additional Curriculum & Educational Program Notes */}
                  <div className="space-y-4 pt-2">
                    {(extraParagraphs || STUDENT_EXTRA).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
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
                      {(careItems || WE_TAKE_CARE_OF_ITEMS).map((item, i) => (
                        <li
                          key={i}
                          className="grid grid-cols-[auto_1fr] gap-3 items-start p-3 bg-[var(--paleblue)]/30 border border-[var(--ink)]/30"
                        >
                          <span className="mt-1.5 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Student Trips Photo & Consultation Card */}
                  <div className="border border-[var(--ink)] overflow-hidden bg-[var(--ink)] text-[var(--ink)]">
                    <div className="p-6 flex flex-col gap-3">
                      <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral-ink)]">
                        {ctaEyebrow || "Bespoke Architecture Itineraries"}
                      </span>
                      <h4 className="text-lg font-bold uppercase leading-tight">
                        {ctaHeading || "Plan Your Student Tour"}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--paper)]/80">
                        {ctaBody ||
                          "Contact our team to establish your customized route, accommodation options, and academic study credits."}
                      </p>
                      <div className="pt-2">
                        <CTAButton to="/contact" hash="form">
                          Request a Quote
                        </CTAButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : isCustomItineraries ? (
              /* Custom Itineraries specific rich client content */
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Column: Narrative & Professional Development (7 cols) */}
                <div className="lg:col-span-7 space-y-6 text-sm md:text-base leading-relaxed">
                  {(narrativeParagraphs || CUSTOM_NARRATIVE).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {/* 2 Feature Callout Blocks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[var(--ink)] py-6">
                    {(callouts || CUSTOM_CALLOUTS).map((c, i) => (
                      <div
                        key={i}
                        className={
                          i === 0
                            ? "p-5 bg-[var(--paleblue)]/40 border border-[var(--ink)]"
                            : "p-5 bg-[var(--paper)] border border-[var(--ink)]"
                        }
                      >
                        <span
                          className={
                            i === 0
                              ? "text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral-ink)] block mb-2"
                              : "text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--ink)]/70 block mb-2"
                          }
                        >
                          {c.title}
                        </span>
                        <p className="text-xs md:text-sm leading-relaxed">{c.body}</p>
                      </div>
                    ))}
                  </div>

                  {/* Collaboration & Tailor Made Design */}
                  <div className="space-y-4 pt-2">
                    {(extraParagraphs || CUSTOM_EXTRA).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* Right Column: Highlights Card & Photo Showcase (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-6 md:p-8 border border-[var(--ink)] bg-[var(--paper)] flex flex-col gap-5">
                    <div>
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] block mb-1">
                        Full Scope
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold uppercase">
                        Tailor-Made Services
                      </h3>
                    </div>
                    <ul className="grid gap-3 text-sm leading-relaxed">
                      {(careItems || CUSTOM_ITINERARIES_ITEMS).map((item, i) => (
                        <li
                          key={i}
                          className="grid grid-cols-[auto_1fr] gap-3 items-start p-3 bg-[var(--paleblue)]/30 border border-[var(--ink)]/30"
                        >
                          <span className="mt-1.5 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Photo & Quotation Card */}
                  <div className="border border-[var(--ink)] overflow-hidden bg-[var(--ink)] text-[var(--ink)]">
                    <div className="p-6 flex flex-col gap-3">
                      <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral-ink)]">
                        {ctaEyebrow || "Tailor Made Journeys"}
                      </span>
                      <h4 className="text-lg font-bold uppercase leading-tight">
                        {ctaHeading || "Plan Your Custom Itinerary"}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--paper)]/80">
                        {ctaBody ||
                          "We prepare your architecture trip for your group according to their interests; our itineraries are tailor made for each client."}
                      </p>
                      <div className="pt-2">
                        <CTAButton to="/contact" hash="form">
                          Get a Quotation Now
                        </CTAButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : isCorporate ? (
              /* Corporate Journeys specific rich client content */
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Column: Narrative & 3 Collectives (7 cols) */}
                <div className="lg:col-span-7 space-y-6 text-sm md:text-base leading-relaxed">
                  {(narrativeParagraphs || CORPORATE_NARRATIVE).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {/* Three Collectives Section */}
                  <div className="space-y-4 pt-4 border-t border-[var(--ink)]">
                    <h3 className="text-lg md:text-xl font-bold uppercase leading-tight">
                      {collectivesHeading ||
                        "We organize tailor made trips and travels for three different types of collectives:"}
                    </h3>

                    <div className="grid gap-4">
                      {(collectiveItems || CORPORATE_COLLECTIVES).map((c, i) => {
                        const bgClass =
                          i === 0
                            ? "bg-[var(--paleblue)]/40"
                            : i === 1
                              ? "bg-[var(--paper)]"
                              : "bg-[var(--paleblue)]/20";
                        const badgeClass =
                          i === 1 ? "text-[var(--ink)]/70" : "text-[var(--coral-ink)]";
                        const target =
                          (c as { target?: string }).target ||
                          CORPORATE_COLLECTIVES[i]?.target ||
                          "custom-itineraries";
                        return (
                          <div
                            key={i}
                            className={`p-5 border border-[var(--ink)] ${bgClass} flex flex-col justify-between gap-3`}
                          >
                            <div>
                              <span
                                className={`text-[10px] tracking-[0.22em] uppercase font-bold ${badgeClass} block mb-1`}
                              >
                                Collectives · 0{i + 1}
                              </span>
                              <h4 className="text-base md:text-lg font-bold uppercase">
                                {c.title}
                              </h4>
                              <p className="mt-1 text-xs md:text-sm leading-relaxed text-[var(--ink)]/90">
                                {c.body}
                              </p>
                            </div>
                            <Link
                              to="/services"
                              search={{ service: target }}
                              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--coral-ink)] hover:underline pt-1"
                            >
                              Read more +
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: We take care of & Photo Showcase (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-6 md:p-8 border border-[var(--ink)] bg-[var(--paper)] flex flex-col gap-5">
                    <div>
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] block mb-1">
                        Full Scope
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold uppercase">We take care of:</h3>
                    </div>
                    <ul className="grid gap-3 text-sm leading-relaxed">
                      {(careItems || WE_TAKE_CARE_OF_ITEMS).map((item, i) => (
                        <li
                          key={i}
                          className="grid grid-cols-[auto_1fr] gap-3 items-start p-3 bg-[var(--paleblue)]/30 border border-[var(--ink)]/30"
                        >
                          <span className="mt-1.5 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Photo & Consultation Card */}
                  <div className="border border-[var(--ink)] overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
                    <div className="p-6 flex flex-col gap-3">
                      <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral-ink)]">
                        {ctaEyebrow || "Corporate & Organizations"}
                      </span>
                      <h4 className="text-lg font-bold uppercase leading-tight">
                        {ctaHeading || "Corporate Journeys & Seminars"}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--paper)]/80">
                        {ctaBody ||
                          "Tailor-made itineraries, training workshops, and client-relations travel planned with architectural experts."}
                      </p>
                      <div className="pt-2">
                        <CTAButton to="/contact" hash="form">
                          Enquire For Your Company
                        </CTAButton>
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
                      <li
                        key={d}
                        className="grid grid-cols-[auto_1fr] gap-3 items-start p-4 border border-[var(--ink)] bg-[var(--paper)]"
                      >
                        <span className="mt-1 h-2 w-2 bg-[var(--coral)] inline-block shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <CTAButton to={active.to} hash={active.hash}>
                      {active.enquireLabel}
                    </CTAButton>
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
                    <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--coral-ink)]">
                      {active.tag} Service
                    </span>
                    <h4 className="text-lg font-bold uppercase leading-tight">{active.t}</h4>
                    <p className="text-xs leading-relaxed text-[var(--paper)]/80">
                      Tailor-made architectural programs organized with certified specialists and
                      local access.
                    </p>
                    <div className="pt-2">
                      <CTAButton to={active.to} hash={active.hash}>
                        {active.enquireLabel}
                      </CTAButton>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </>
      ) : (
        /* All Services 3-Column Grid Overview */
        <>
          <section className="px-6 md:px-10 py-10 md:py-14 border-b border-[var(--ink)]">
            <Breadcrumbs items={[{ name: "Travel services" }]} />
            <div className="mt-4 text-xs md:text-sm font-bold tracking-[0.14em] uppercase">
              {heroEyebrow}
            </div>
            <h1 className="mt-2 text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-3xl whitespace-pre-line">
              {heroTitleText}
            </h1>
            <p className="mt-4 text-sm md:text-base leading-relaxed max-w-2xl font-medium">
              {heroIntroText}
            </p>
          </section>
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
                      <h2 className="text-xl md:text-2xl font-bold uppercase leading-tight transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                        {cms?.title || s.t}
                      </h2>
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
        </>
      )}

      {/* What We Handle Section */}
      <section className="border-b border-[var(--ink)] px-6 md:px-10 py-10 md:py-14">
        <div className="text-[11px] tracking-[0.22em] uppercase mb-3">
          {handleCms?.subtitle || "What we handle"}
        </div>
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

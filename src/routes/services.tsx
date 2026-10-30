import { Compass, Presentation, Users, BookOpen, Briefcase, Ticket, type LucideIcon } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import studentTripsImg from "@/assets/student_trips.jpg";
import tailorMadeImg from "@/assets/tailor_made_trips.jpg";
import architectureTripImg from "@/assets/architecture_trip.jpg";
import img from "@/assets/trip-porto.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { CTAButton } from "@/components/site/CTAButton";
import { fetchCmsPage, getCmsSection, getCmsSectionItems } from "@/lib/api";

type ServicesSearch = { service?: string };

export const Route = createFileRoute("/services")({
  validateSearch: (search: Record<string, unknown>): ServicesSearch => ({
    service: typeof search.service === "string" ? search.service : undefined,
  }),
  loader: () => fetchCmsPage("services", "FRA"),
  head: () => ({
    meta: [
      { title: "Services de Voyage — Artchitectours" },
      {
        name: "description",
        content:
          "Voyages d'études étudiants, itinéraires sur mesure et séjours d'entreprise conçus par des architectes experts.",
      },
      { property: "og:title", content: "Services de Voyage — Artchitectours" },
      {
        property: "og:description",
        content:
          "Voyages d'études étudiants, itinéraires sur mesure et séjours d'entreprise conçus par des architectes experts.",
      },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    n: "01",
    id: "group-trips",
    tag: "Éducatif",
    t: "Voyages d'Étudiants en Groupe",
    subtitle: "Voyages d'Architecture Universitaires & Académiques",
    image: studentTripsImg,
    heroEyebrow: "Services de Voyage d'Architecture · Éducatif",
    heroTitle: "Voyages d'étudiants\nen groupe",
    heroIntro:
      "Voyages éducatifs conçus pour les étudiants en collaboration avec les universités d'architecture les plus prestigieuses — alliant rigueur académique, hébergement jeunesse et crédits universitaires.",
    body: "Voyages éducatifs conçus pour les étudiants en collaboration avec les facultés d'architecture référentes, associant un programme pédagogique exigeant avec une logistique économique, des auberges de jeunesse et des accords de crédits universitaires.",
    details: [
      "Accords avec les universités pour valider les programmes de voyage en crédits académiques",
      "Conçu conjointement avec l'enseignant responsable du groupe pour une intégration pédagogique idéale",
      "Hébergement en auberge de jeunesse ou pension et transport en autocar pour maîtriser le budget des étudiants",
      "Liberté de suivre nos itinéraires proposés ou de créer votre propre parcours guidé par nos experts",
      "Organisation de présentations, séminaires et conférences avec des architectes et designers locaux",
      "Gestion logistique intégrale incluant transports, hébergement, assistance, visas et billets de musées",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Planifier un Voyage Étudiant",
  },
  {
    n: "02",
    id: "custom-itineraries",
    tag: "Thématique",
    t: "Itinéraires Sur Mesure",
    subtitle: "Séminaires Professionnels, Ateliers & Ordres d'Architectes",
    image: architectureTripImg,
    heroEyebrow: "Services de Voyage d'Architecture · Thématique",
    heroTitle: "Itinéraires\nSur Mesure",
    heroIntro:
      "Nous organisons votre voyage d'architecture, visites guidées, séminaires et événements sur mesure pour les professionnels, ordres d'architectes et entreprises du secteur.",
    body: "Nous organisons votre voyage d'architecture, visites guidées, ateliers et événements pour les professionnels et ordres d'architectes : des itinéraires personnalisés élaborés selon les exigences exactes de chaque client.",
    details: [
      "Voyages et visites guidées conçus et animés pour les professionnels, en partenariat avec les ordres et entreprises",
      "Parcours structurés sous forme de séminaires-ateliers pour la formation continue des architectes et urbanistes",
      "L'adaptation sur mesure de nos propositions par des architectes locaux garantit la réussite de vos voyages d'études",
      "Un voyage d'architecture bien structuré s'inscrit au cœur de la stratégie de communication et d'image d'une entreprise",
      "Les architectes et urbanistes actualisent leurs pratiques grâce à des rencontres directes avec des experts en destination",
      "Nous préparons le voyage de votre groupe selon vos intérêts grâce à un accompagnement architectural spécialisé",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Demander un Devis Sur Mesure",
  },
  {
    n: "03",
    id: "corporate",
    tag: "Professionnel",
    t: "Voyages d'Entreprise",
    subtitle: "Événements Exécutifs, Networking & Voyages Sur Mesure",
    image: tailorMadeImg,
    heroEyebrow: "Services de Voyage d'Architecture · Professionnel",
    heroTitle: "Voyages\nd'Entreprise",
    heroIntro:
      "Chez Artchitectours, nous disposons d'une grande expérience dans l'organisation de voyages et d'activités sur mesure pour entreprises et institutions — centrés sur l'architecture et le networking haut de gamme.",
    body: "Chez Artchitectours, nous bénéficions d'un savoir-faire reconnu pour organiser des voyages d'affaires et événements exécutifs ; toujours orientés vers l'architecture contemporaine et les rencontres professionnelles d'exception.",
    details: [
      "Conseil sur l'itinéraire optimal selon l'objectif professionnel ou académique du séjour",
      "Recherche et documentation technique détaillée des réalisations et villes visitées",
      "Réservation de salles de conférence et organisation de présentations, séminaires et tables rondes",
      "Mise en relation directe avec des agences d'architecture et designers de renommée internationale",
      "Gestion logistique clé en main (Transport, hébergement haut de gamme, visas et assistance dédiée)",
      "Réservation prioritaire pour musées, biennales d'architecture et expositions",
    ],
    to: "/contact" as const,
    hash: "form",
    enquireLabel: "Consulter pour Entreprise",
  },
];

const HANDLE_ICONS: LucideIcon[] = [
  Compass,
  Presentation,
  Users,
  BookOpen,
  Briefcase,
  Ticket,
];

const WHAT_WE_HANDLE_CARDS = [
  {
    icon: "🗺️",
    title: "Planification d'Itinéraires",
    desc: "Conseil sur mesure adapté précisément à l'orientation architecturale et à l'objectif éducatif de votre séjour.",
  },
  {
    icon: "🏛️",
    title: "Accès aux Experts",
    desc: "Contacts directs et rencontres privées avec des architectes locaux, urbanistes et designers réputés.",
  },
  {
    icon: "🏨",
    title: "Logistique Complète",
    desc: "Prise en charge intégrale des transports, hébergements, visas et accompagnement par un guide architecte local.",
  },
  {
    icon: "🎓",
    title: "Crédits Académiques",
    desc: "Partenariats universitaires et séminaires structurés permettant de valider des crédits d'études.",
  },
  {
    icon: "🎟️",
    title: "Accès Privé aux Édifices",
    desc: "Réservations exclusives pour accéder aux monuments d'exception, musées et agences d'architecture privées.",
  },
  {
    icon: "🤝",
    title: "Networking d'Entreprise",
    desc: "Ateliers et événements de réseau stratégiques conçus pour les entreprises du secteur et ordres professionnels.",
  },
];

const STUDENT_NARRATIVE = [
  "Voyages d'études, projets de fin d'études, partenariats interuniversitaires et programmes pour Écoles Nationales Supérieures d'Architecture (ENSA) et Masters.",
  "Voyages étudiants organisés en collaboration avec les universités d'architecture les plus prestigieuses.",
  "Des séjours alliant apprentissage et découverte grâce aux parcours conçus par une équipe jeune et dynamique. Les itinéraires préservent l'exigence professionnelle en optimisant les coûts d'hébergement et de transport.",
  "Propositions axées sur la réussite académique : auberges de jeunesse sélectionnées, voyages en autocar et optimisation des vols.",
];

const STUDENT_CALLOUTS = [
  {
    title: "Crédits Académiques",
    body: "Nous disposons de conventions universitaires pour valider ces séjours sous forme de crédits académiques (ECTS).",
  },
  {
    title: "Partenariat Enseignants",
    body: "Nous travaillons main dans la main avec l'enseignant responsable pour intégrer parfaitement le voyage au cursus.",
  },
];

const CUSTOM_NARRATIVE = [
  "Voyages et visites guidées conçus spécifiquement pour les professionnels, en partenariat avec les ordres d'architectes et entreprises du bâtiment.",
  "Les parcours sont structurés comme des séminaires-ateliers dédiés à la formation continue des architectes et urbanistes.",
  "Le haut niveau d'adaptation de nos programmes et la rigueur logistique garantissent le succès de nos séjours d'études professionnels.",
];

const CUSTOM_CALLOUTS = [
  {
    title: "Marketing & Relations Clients",
    body: "Un voyage d'architecture parfaitement orchestré renforce vos relations clients et valorise l'image de votre entreprise.",
  },
  {
    title: "Séminaires Professionnels",
    body: "Les architectes actualisent leurs compétences grâce à des conférences thématiques et des visites privées de chantiers.",
  },
];

const CORPORATE_NARRATIVE = [
  "Chez Artchitectours, nous possédons une solide expérience dans l'organisation de séjours et d'événements sur mesure pour groupes d'entreprises.",
  "Nous offrons une gamme complète de services spécialisés en garantissant une qualité irréprochable au meilleur coût.",
  "Nos clients comptent parmi les grandes écoles, ordres professionnels d'architectes, agences de design et sociétés internationales.",
];

const CORPORATE_COLLECTIVES = [
  {
    title: "Groupes d'Étudiants",
    body: "Voyages, séminaires et activités pour Écoles d'Architecture, Universités et Masters Spécialisés.",
    target: "group-trips",
  },
  {
    title: "Groupes Professionnels",
    body: "Voyages et ateliers destinés aux professionnels, ordres d'architectes et entreprises du bâtiment.",
    target: "custom-itineraries",
  },
  {
    title: "Entreprises & Particuliers",
    body: "Voyages VIP sur mesure, activités exclusives et événements d'entreprise pour passionnés d'architecture.",
    target: "custom-itineraries",
  },
];

function ServicesPage() {
  const { service: serviceSlug } = Route.useSearch();
  const cmsPage = Route.useLoaderData();

  const active = SERVICES.find((s) => s.id === serviceSlug);
  const activeCms = active ? getCmsSection(cmsPage, active.id) : undefined;
  const activeTitle = activeCms?.title || active?.t;
  const activeBody = activeCms?.body || active?.body;

  const isStudentTrips = active?.id === "group-trips";
  const isCustomItineraries = active?.id === "custom-itineraries";
  const isCorporate = active?.id === "corporate";

  const narrativeCms = active ? getCmsSection(cmsPage, `${active.id}_narrative`) : undefined;
  const narrativeParagraphs = narrativeCms?.body
    ? narrativeCms.body.split(/\n\s*\n/).filter(Boolean)
    : (isStudentTrips
        ? STUDENT_NARRATIVE
        : isCustomItineraries
        ? CUSTOM_NARRATIVE
        : isCorporate
        ? CORPORATE_NARRATIVE
        : []);

  const calloutsCmsItems = active ? getCmsSectionItems(cmsPage, `${active.id}_callouts`) : [];
  const calloutBoxes = calloutsCmsItems.length > 0
    ? calloutsCmsItems.map((it) => ({ title: it.title || "", body: it.body || "" }))
    : (isStudentTrips
        ? STUDENT_CALLOUTS
        : isCustomItineraries
        ? CUSTOM_CALLOUTS
        : []);

  const collectivesCmsSec = getCmsSection(cmsPage, "corporate_collectives");
  const collectivesCmsItems = getCmsSectionItems(cmsPage, "corporate_collectives");
  const corporateCollectives = collectivesCmsItems.length > 0
    ? collectivesCmsItems.map((it, i) => ({
        title: it.title || CORPORATE_COLLECTIVES[i]?.title || "",
        body: it.body || CORPORATE_COLLECTIVES[i]?.body || "",
        target: CORPORATE_COLLECTIVES[i]?.target || "custom-itineraries",
      }))
    : CORPORATE_COLLECTIVES;

  const careCmsItems = active ? getCmsSectionItems(cmsPage, `${active.id}_care`) : [];
  const careBullets = careCmsItems.length > 0
    ? careCmsItems.map((it) => it.title || "").filter(Boolean)
    : (active?.details ?? []);

  const ctaCms = active ? getCmsSection(cmsPage, `${active.id}_cta`) : undefined;
  const ctaEyebrow = ctaCms?.subtitle || "Besoin d'une proposition personnalisée ?";
  const ctaTitle = ctaCms?.title || "Voyages d'Architecture Sur Mesure";
  const ctaBody = ctaCms?.body || "Notre équipe collabore directement avec les directeurs d'écoles, enseignants et dirigeants d'entreprises pour élaborer des séjours exclusifs.";

  const whatWeHandleCms = getCmsSection(cmsPage, "what_we_handle");
  const whatWeHandleItems = getCmsSectionItems(cmsPage, "what_we_handle");
  const whatWeHandleCards = whatWeHandleItems.length > 0
    ? whatWeHandleItems.map((it, i) => ({
        icon: WHAT_WE_HANDLE_CARDS[i]?.icon || "🏛️",
        title: it.title || WHAT_WE_HANDLE_CARDS[i]?.title || "",
        desc: it.body || WHAT_WE_HANDLE_CARDS[i]?.desc || "",
      }))
    : WHAT_WE_HANDLE_CARDS;

  return (
    <PageFrame>
      {/* HERO BANNER SECTION (Shown only when active service is selected) */}
      {active && (
        <div className="relative w-full overflow-hidden border-b border-[var(--ink)] bg-[var(--paper)]">
          <img
            src={activeCms?.imageUrl || active.image}
            alt={activeTitle || active.t}
            className="w-full h-[40vh] md:h-[60vh] lg:h-[80vh] object-cover block"
          />
        </div>
      )}

      {/* MAIN CONTENT AREA WITH SIDEBAR SELECTOR & EDITORIAL GRID */}
      <section className="w-full px-6 md:px-10 lg:px-12 py-10 md:py-14">
        {active ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT STICKY SIDEBAR (4 COLS ON DESKTOP) */}
            <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
              {/* QUICK QUOTE CALLOUT CARD */}
              <div className="border border-[var(--ink)] bg-[var(--ink)] text-white p-6 space-y-4 shadow-md">
                <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--coral)]">
                  {ctaEyebrow}
                </div>
                <h3 className="text-xl font-bold uppercase leading-snug">
                  {ctaTitle}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-300">
                  {ctaBody}
                </p>
                <div className="pt-2">
                  <CTAButton to="/contact" hash="form">
                    {active.enquireLabel} →
                  </CTAButton>
                </div>
              </div>
            </div>

            {/* RIGHT MAIN DETAILS PANEL (8 COLS ON DESKTOP) */}
            <div className="lg:col-span-8 space-y-10">
              {/* SERVICE OVERVIEW & INTRO NARRATIVE */}
              <div className="space-y-4 border-b border-[var(--ink)]/20 pb-8">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--coral)] font-mono">
                    {active.n} / {active.tag}
                  </span>
                  <span className="text-[var(--ink)]/30">•</span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)]/70">
                    {active.subtitle}
                  </span>
                </div>
                <h2 className="text-2xl md:text-4xl font-extrabold uppercase leading-tight">
                  {activeTitle}
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-[var(--ink)]/90 font-medium">
                  {activeBody}
                </p>
              </div>

              {/* RICH SERVICE-SPECIFIC SECTIONS */}
              {isStudentTrips ? (
                <div className="space-y-8">
                  {/* NARRATIVE PARAGRAPHS */}
                  <div className="space-y-4 text-sm md:text-base leading-relaxed">
                    {narrativeParagraphs.map((p, i) => (
                      <p key={i} className="text-[var(--ink)]/85">
                        {p}
                      </p>
                    ))}
                  </div>

                  {/* FEATURE CALLOUT CARDS */}
                  {calloutBoxes.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {calloutBoxes.map((c, i) => (
                        <div
                          key={i}
                          className="p-5 border border-[var(--ink)] bg-[var(--paleblue)]/30 space-y-2 relative overflow-hidden"
                        >
                          <div className="w-1.5 h-full bg-[var(--coral)] absolute left-0 top-0" />
                          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[var(--coral)] block">
                            Avantage Académique 0{i + 1}
                          </span>
                          <h4 className="text-base font-bold uppercase">{c.title}</h4>
                          <p className="text-xs md:text-sm leading-relaxed text-[var(--ink)]/80">{c.body}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* WE TAKE CARE OF: GRID CARDS */}
                  <div className="space-y-4 pt-4 border-t border-[var(--ink)]/20">
                    <h3 className="text-xl font-bold uppercase">Nous Prenons En Charge :</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {careBullets.map((d, i) => (
                        <div
                          key={i}
                          className="p-4 border border-[var(--ink)] bg-[var(--paper)] flex items-start gap-3 hover:border-[var(--coral)] transition-colors"
                        >
                          <span className="h-2 w-2 bg-[var(--coral)] shrink-0 mt-2" />
                          <span className="text-xs md:text-sm font-medium leading-relaxed">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : isCustomItineraries ? (
                <div className="space-y-8">
                  {/* NARRATIVE PARAGRAPHS */}
                  <div className="space-y-4 text-sm md:text-base leading-relaxed">
                    {narrativeParagraphs.map((p, i) => (
                      <p key={i} className="text-[var(--ink)]/85">
                        {p}
                      </p>
                    ))}
                  </div>

                  {/* FEATURE CALLOUT CARDS */}
                  {calloutBoxes.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {calloutBoxes.map((c, i) => (
                        <div
                          key={i}
                          className="p-5 border border-[var(--ink)] bg-[var(--paleblue)]/30 space-y-2 relative overflow-hidden"
                        >
                          <div className="w-1.5 h-full bg-[var(--coral)] absolute left-0 top-0" />
                          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[var(--coral)] block">
                            Orientation Professionnelle 0{i + 1}
                          </span>
                          <h4 className="text-base font-bold uppercase">{c.title}</h4>
                          <p className="text-xs md:text-sm leading-relaxed text-[var(--ink)]/80">{c.body}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* WE TAKE CARE OF: GRID CARDS */}
                  <div className="space-y-4 pt-4 border-t border-[var(--ink)]/20">
                    <h3 className="text-xl font-bold uppercase">Prestations Sur Mesure :</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {careBullets.map((d, i) => (
                        <div
                          key={i}
                          className="p-4 border border-[var(--ink)] bg-[var(--paper)] flex items-start gap-3 hover:border-[var(--coral)] transition-colors"
                        >
                          <span className="h-2 w-2 bg-[var(--coral)] shrink-0 mt-2" />
                          <span className="text-xs md:text-sm font-medium leading-relaxed">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : isCorporate ? (
                <div className="space-y-8">
                  {/* NARRATIVE PARAGRAPHS */}
                  <div className="space-y-4 text-sm md:text-base leading-relaxed">
                    {narrativeParagraphs.map((p, i) => (
                      <p key={i} className="text-[var(--ink)]/85">
                        {p}
                      </p>
                    ))}
                  </div>

                  {/* THREE COLLECTIVES CARDS */}
                  <div className="space-y-4 pt-4 border-t border-[var(--ink)]/20">
                    <h3 className="text-xl font-bold uppercase">
                      {collectivesCmsSec?.title || "Organisations & Groupes Cibles :"}
                    </h3>
                    <div className="grid gap-4">
                      {corporateCollectives.map((c, i) => (
                        <div
                          key={i}
                          className="p-5 border border-[var(--ink)] bg-[oklch(0.98_0.002_90)] flex flex-col justify-between gap-3"
                        >
                          <div>
                            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[var(--coral)] block mb-1">
                              Groupe Cible 0{i + 1}
                            </span>
                            <h4 className="text-base md:text-lg font-bold uppercase">{c.title}</h4>
                            <p className="mt-1 text-xs md:text-sm leading-relaxed text-[var(--ink)]/80">{c.body}</p>
                          </div>
                          <Link
                            to="/services"
                            search={{ service: c.target }}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--coral)] hover:underline pt-1"
                          >
                            Explorer {c.title} →
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* WE TAKE CARE OF: GRID CARDS */}
                  <div className="space-y-4 pt-4 border-t border-[var(--ink)]/20">
                    <h3 className="text-xl font-bold uppercase">Services d'Entreprise :</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {careBullets.map((d, i) => (
                        <div
                          key={i}
                          className="p-4 border border-[var(--ink)] bg-[var(--paper)] flex items-start gap-3 hover:border-[var(--coral)] transition-colors"
                        >
                          <span className="h-2 w-2 bg-[var(--coral)] shrink-0 mt-2" />
                          <span className="text-xs md:text-sm font-medium leading-relaxed">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {careBullets.map((d, i) => (
                      <div
                        key={i}
                        className="p-4 border border-[var(--ink)] bg-[var(--paper)] flex items-start gap-3"
                      >
                        <span className="h-2 w-2 bg-[var(--coral)] shrink-0 mt-2" />
                        <span className="text-xs md:text-sm font-medium leading-relaxed">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* OVERVIEW VIEW: 3-COLUMN ARCHITECTURAL EDITORIAL CARDS */
          <div className="space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--coral)] font-mono">
                Services de Voyage d'Architecture
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase leading-tight">
                Solutions Spécialisées de Voyage
              </h2>
              <p className="text-sm md:text-base text-[var(--ink)]/80 font-medium">
                Sélectionnez un service ci-dessous pour découvrir nos itinéraires sur mesure, accords académiques et séminaires professionnels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {SERVICES.map((s) => {
                const sCms = getCmsSection(cmsPage, s.id);
                const sTitle = sCms?.title || s.t;
                const sBody = sCms?.body || s.body;
                const sImg = sCms?.imageUrl || s.image;

                return (
                  <Link
                    key={s.n}
                    to="/services"
                    search={{ service: s.id }}
                    className="group border border-[var(--ink)] bg-[var(--paper)] hover:bg-[oklch(0.98_0.002_90)] flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden border-b border-[var(--ink)] relative">
                        <img
                          src={sImg}
                          alt={sTitle}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 right-3 text-[10px] font-mono tracking-[0.2em] uppercase bg-[var(--paper)] border border-[var(--ink)] px-2.5 py-1 font-bold">
                          {s.tag}
                        </span>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between border-b border-[var(--ink)]/15 pb-2">
                          <span className="text-xs font-mono font-bold uppercase text-[var(--coral)]">
                            Service {s.n}
                          </span>
                          <span className="text-xs uppercase font-medium text-[var(--ink)]/60">
                            Artchitectours
                          </span>
                        </div>

                        <h3 className="text-xl font-bold uppercase leading-snug group-hover:text-[var(--coral)] transition-colors">
                          {sTitle}
                        </h3>

                        <p className="text-xs md:text-sm leading-relaxed text-[var(--ink)]/80">
                          {sBody}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="w-full border border-[var(--ink)] bg-[var(--ink)] text-white py-3 text-center text-xs font-bold uppercase tracking-[0.16em] group-hover:bg-[var(--coral)] transition-colors flex items-center justify-center gap-2">
                        <span>Explorer le Service</span>
                        <span>→</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* END-TO-END WHAT WE HANDLE SECTION */}
      <section className="border-t border-b border-[var(--ink)] bg-[oklch(0.98_0.002_90)] px-6 md:px-10 lg:px-12 py-12 md:py-16">
        <div className="w-full space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[var(--coral)]">
              {whatWeHandleCms?.subtitle || "Gestion Logistique Intégrale"}
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase leading-tight">
              {whatWeHandleCms?.title || "Nous Prenons Tout En Charge"}
            </h2>
            <p className="text-xs md:text-sm text-[var(--ink)]/75">
              Nous gérons chaque détail de votre voyage afin que vous puissiez vous concentrer pleinement sur l'expérience architecturale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {whatWeHandleCards.map((c, i) => {
              const IconComp = (HANDLE_ICONS[i % HANDLE_ICONS.length] || Compass) as LucideIcon;
              return (
                <div
                  key={i}
                  className="group p-6 border border-[var(--ink)] bg-[var(--paper)] space-y-4 shadow-sm hover:border-[var(--coral)] hover:shadow-md transition-all duration-200"
                >
                  <div className="w-12 h-12 border border-[var(--ink)] bg-[var(--paleblue)] flex items-center justify-center text-[var(--coral)] group-hover:bg-[var(--coral)] group-hover:text-[var(--paper)] transition-colors">
                    <IconComp className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h4 className="text-base font-bold uppercase tracking-tight leading-snug">{c.title}</h4>
                  <p className="text-xs leading-relaxed text-[var(--ink)]/80">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

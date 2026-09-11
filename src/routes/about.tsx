import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/trip-mexico.jpg";
import brasilia from "@/assets/trip-brasilia.jpg";
import marrakech from "@/assets/trip-marrakech.jpg";
import tokyo from "@/assets/trip-tokyo.jpg";
import porto from "@/assets/trip-porto.jpg";
import copenhagen from "@/assets/trip-copenhagen.jpg";
import unicefImg from "@/assets/csr-unicef.jpg";
import unicefSeal from "@/assets/csr-unicef-seal.jpg";
import unicefHandshake from "@/assets/csr-unicef-handshake.jpg";
import unicefSigning from "@/assets/csr-unicef-signing.jpg";
import co2Img from "@/assets/csr-co2.jpg";
import co2Badge from "@/assets/csr-co2-badge.jpg";
import partnerCoffee from "@/assets/csr-partner-coffee.jpg";
import partnerGorilla from "@/assets/csr-partner-gorilla.jpg";
import partnerMacaws from "@/assets/csr-partner-macaws.jpg";
import partnerWind from "@/assets/csr-partner-wind.jpg";
import partnerAmazon from "@/assets/csr-partner-amazon.jpg";
import partnerLake from "@/assets/csr-partner-lake.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { ReviewsSection } from "@/components/site/ReviewsSection";
import { fetchSiteStats, fetchCmsPage, getCmsSection } from "@/lib/api";

export const Route = createFileRoute("/about")({
  loader: async () => {
    const [siteStats, cmsPage] = await Promise.all([fetchSiteStats(), fetchCmsPage("about")]);
    return { siteStats, cmsPage };
  },
  head: () => ({
    meta: [
      { title: "À Propos — Artchitectours" },
      {
        name: "description",
        content:
          "Agence de voyages spécialisée conçue par des architectes. Notre mission, nos avis et notre RSE.",
      },
      { property: "og:title", content: "À Propos — Artchitectours" },
      {
        property: "og:description",
        content: "Agence de voyages spécialisée conçue par des architectes.",
      },
    ],
  }),
  component: AboutPage,
});

const DEFAULT_MISSION_PARAGRAPHS = [
  "Artchitectours est l'agence de voyages, de circuits et d'événements de référence mondiale liée à l'architecture et à l'urbanisme. Nous avons commencé en 2005 par des visites guidées menées par des architectes à Barcelone, et depuis lors notre vocation a été de nous développer, couvrant de nouveaux pays et de nouvelles villes à travers le monde.",
  "Notre équipe, formée d'architectes collaborateurs locaux dans le monde entier, travaille à diffuser l'architecture, l'urbanisme et le design à travers leur passion et leurs connaissances. Notre siège social est situé à Barcelone, où notre équipe d'architectes conçoit et prépare votre voyage ou événement sur mesure.",
  "Nous travaillons avec des agences d'architecture, des collèges et universités, ainsi que des agences de tourisme et d'événements du monde entier, en créant des voyages thématiques autour de l'architecture, de l'art et du design.",
  "Chaque itinéraire est conçu et vérifié par un architecte en exercice, et non par un voyagiste générique : de la première visite sur le terrain au programme final publié, l'objectif est toujours le même : se rapprocher des bâtiments, des hommes qui les ont créés et des villes qui ont grandi autour d'eux.",
  "Aujourd'hui, cela signifie un réseau permanent de collaborateurs locaux sur le terrain en Europe, aux Amériques et au-delà, pour que chaque voyage que nous organisons vous ouvre les portes qu'une visite purement commerciale ne pourrait jamais vous ouvrir.",
];
const DEFAULT_LOGO_MARQUEE = [
  "COAC · Catalogne",
  "CTAV · Valence",
  "ETSAB Barcelone",
  "UPC",
  "UIC Barcelone",
  "Université Mackenzie",
  "American Institute of Architects",
  "Fondation Mies van der Rohe",
  "Boscolo Travel Inside",
  "American Express",
];
const DEFAULT_NETWORK_LINKS = [
  { l: "Anglais", href: "https://www.artchitectours.com/" },
  { l: "Espagne", href: "https://artchitectours.es" },
  { l: "France", href: "https://artchitectours.fr" },
  { l: "Catalogne", href: "https://artchitectours.cat" },
  { l: "Brésil", href: "https://artchitectours.com.br" },
];
const DEFAULT_CSR_PRINCIPLES = [
  {
    t: "Voyage durable",
    body: "Nous privilégions des options de voyage respectueuses de l'environnement et soutenons les entreprises locales pour réduire notre empreinte carbone.",
  },
  {
    t: "Connexion communautaire",
    body: "Nos circuits sont conçus pour respecter les cultures locales et favoriser un engagement sincère auprès des communautés.",
  },
  {
    t: "Éducation et sensibilisation",
    body: "Nous sensibilisons à la conservation architecturale et au design durable grâce à nos programmes de voyage.",
  },
  {
    t: "Partenariats locaux",
    body: "Une partie de nos bénéfices est allouée à des organisations locales axées sur la conservation, l'éducation et le développement communautaire.",
  },
  {
    t: "Développement des employés",
    body: "Nous investissons dans la formation de notre propre équipe, de sorte qu'une pratique socialement responsable anime chaque voyage que nous concevons.",
  },
];

function AboutPage() {
  const { siteStats, cmsPage } = Route.useLoaderData();
  const [activeCsr, setActiveCsr] = useState<"unicef" | "co2" | null>("unicef");

  const heroCms = getCmsSection(cmsPage, "hero");
  const heroEyebrow = heroCms?.subtitle || "À propos / Depuis 2005";
  const heroTitleText = heroCms?.title || "Conçu par des\nArchitectes";
  const heroIntro = heroCms?.body || "Voyages, expériences et lieux. Tout en un seul service.";
  const heroImage = heroCms?.imageUrl || img;

  const missionCms = getCmsSection(cmsPage, "mission");
  const missionHeading =
    missionCms?.title || "Votre partenaire pour voyages et événements à travers le monde";
  const missionParagraphs = missionCms?.body
    ? missionCms.body.split("\n\n")
    : DEFAULT_MISSION_PARAGRAPHS;

  const logoMarqueeCms = getCmsSection(cmsPage, "logo_marquee");
  const logoMarqueeCaption =
    logoMarqueeCms?.subtitle ||
    "Reconnu par les écoles d'architecture, agences et institutions du monde entier";
  const logoMarqueeItems = logoMarqueeCms?.title
    ? logoMarqueeCms.title.split(" · ")
    : DEFAULT_LOGO_MARQUEE;

  const networkCms = getCmsSection(cmsPage, "network");
  const networkHeading = networkCms?.title || "Des architectes locaux à chaque destination";
  const networkTiles = networkCms?.items?.length
    ? networkCms.items.map((i) => ({ img: i.imageUrl || "", c: i.title || "" }))
    : [
        { img: brasilia, c: "Brésil" },
        { img: marrakech, c: "Maroc" },
        { img: tokyo, c: "Japon" },
        { img: porto, c: "Portugal" },
      ];

  const networkLinksCms = getCmsSection(cmsPage, "network_links");
  const networkLinksCaption =
    networkLinksCms?.subtitle ||
    "Nous gérons également des sites dédiés en langues locales — chaque lien ouvre un site Artchitectours indépendant";
  const networkLinks = networkLinksCms?.items?.length
    ? networkLinksCms.items.map((i) => ({ l: i.title || "", href: i.linkUrl || "#" }))
    : DEFAULT_NETWORK_LINKS;

  const csrIntroCms = getCmsSection(cmsPage, "csr_intro");
  const csrHeading = csrIntroCms?.title || "Responsabilité Sociale des Entreprises";
  const csrIntro =
    csrIntroCms?.body ||
    "Chez Artchitectours, nous reconnaissons l'impact profond des voyages et de l'architecture sur les communautés locales et l'environnement. Notre engagement en matière de RSE reflète notre dévouement en faveur de pratiques éthiques et durables.";

  const csrUnicefCms = getCmsSection(cmsPage, "csr_unicef");
  const csrUnicefHeading = csrUnicefCms?.title || "UNICEF · Pymes Amigas";
  const csrUnicefTag = csrUnicefCms?.subtitle || "Partenaire depuis 2021";
  const csrUnicefParagraphs = csrUnicefCms?.body
    ? csrUnicefCms.body.split("\n\n")
    : [
        "Depuis 2021, Artchitectours fait partie du programme Pymes Amigas d'UNICEF, une initiative destinée aux petites et moyennes entreprises, associations professionnelles et autres acteurs privés engagés en faveur de l'enfance et du développement durable. Nous versons une contribution annuelle à l'initiative 'Multiplica por la Infancia' d'UNICEF Espagne, qui rassemble de nombreuses petites contributions pour multiplier leur impact.",
        "Les entités Multiplica soutiennent le programme Écoles pour l'Afrique, créé en 2004 avec la Fondation Nelson Mandela et la Fondation Peter Krämer pour construire des écoles adaptées aux enfants: des espaces sûrs combinant éducation, eau potable, soins de santé, alimentation et hygiène.",
      ];

  const csrUnicefImagesCms = getCmsSection(cmsPage, "csr_unicef_images");
  const csrUnicefImages = csrUnicefImagesCms?.items?.length
    ? csrUnicefImagesCms.items.map((i) => i.imageUrl || "").filter(Boolean)
    : [unicefImg, unicefSeal, unicefHandshake, unicefSigning];

  const csrUnicefStatsCms = getCmsSection(cmsPage, "csr_unicef_stats");
  const csrUnicefStats = csrUnicefStatsCms?.items?.length
    ? csrUnicefStatsCms.items.map((i) => ({ n: i.title || "", l: i.body || "" }))
    : [
        { n: "28,5M", l: "Enfants soutenus depuis 2005" },
        { n: "13", l: "Pays africains, avec un accent particulier sur les enfants handicapés" },
      ];

  const csrCo2Cms = getCmsSection(cmsPage, "csr_co2");
  const csrCo2Heading = csrCo2Cms?.title || "Empreinte CO₂";
  const csrCo2Tag = csrCo2Cms?.subtitle || "Compensation carbone";
  const csrCo2Paragraph =
    csrCo2Cms?.body ||
    "Notre engagement envers l'environnement est une priorité qui guide toutes nos actions. Grâce à notre partenariat avec Sustainable Travel International (STI) — organisation qui connecte voyageurs et entreprises à des projets vérifiés de compensation carbone depuis 2002 —, nous compensons 100% des émissions de CO₂ générées par nos voyages, en investissant dans des projets internationaux audités qui protègent les écosystèmes vulnérables et promeuvent les énergies renouvelables.";

  const csrCo2ImagesCms = getCmsSection(cmsPage, "csr_co2_images");
  const csrCo2Images = csrCo2ImagesCms?.items?.length
    ? csrCo2ImagesCms.items.map((i) => i.imageUrl || "").filter(Boolean)
    : [
        co2Img,
        co2Badge,
        copenhagen,
        partnerAmazon,
        partnerWind,
        partnerMacaws,
        partnerCoffee,
        partnerGorilla,
        partnerLake,
      ];

  const csrCo2TableCms = getCmsSection(cmsPage, "csr_co2_table");
  const csrCo2TableRows = csrCo2TableCms?.items?.length
    ? csrCo2TableCms.items.map((i) => ({
        trip: i.title || "",
        days: i.subtitle || "",
        offset: i.body || "",
      }))
    : [
        { trip: "Finlande · Alvar Aalto", days: "8", offset: "15.625 t" },
        { trip: "Barcelone · Architecture de l'Héritage", days: "7", offset: "26.25 t" },
        { trip: "Japon", days: "15", offset: "588 t" },
      ];

  const csrPrinciplesCms = getCmsSection(cmsPage, "csr_principles");
  const csrPrinciples = csrPrinciplesCms?.items?.length
    ? csrPrinciplesCms.items.map((i) => ({ t: i.title || "", body: i.body || "" }))
    : DEFAULT_CSR_PRINCIPLES;

  return (
    <PageFrame>
      <section
        id="agency"
        id-alias="mission"
        className="grid grid-cols-1 lg:grid-cols-2 border-b border-[var(--ink)]"
      >
        <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--ink)] flex flex-col justify-between gap-10">
          <div>
            <div className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-3">
              01 / Mission
            </div>
            <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">
              {missionHeading}
            </h2>
          </div>
          <div className="border-t border-[var(--ink)] pt-4">
            <div className="text-4xl md:text-5xl font-bold leading-none">2005</div>
            <div className="mt-2 text-xs md:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--ink)]/80">
              Fondée à Barcelone, toujours basée là aujourd'hui
            </div>
          </div>
        </div>
        <div className="p-6 md:p-10 text-sm md:text-base uppercase tracking-[0.05em] leading-relaxed flex flex-col gap-4 font-medium">
          {missionParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section className="border-b border-[var(--ink)] py-6">
        <div className="px-6 md:px-10 text-xs font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-4">
          {logoMarqueeCaption}
        </div>
        <div className="marquee-viewport relative overflow-hidden">
          <div className="marquee-track items-center pl-4">
            {[...logoMarqueeItems, ...logoMarqueeItems].map((c, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-6 text-lg md:text-2xl font-bold uppercase tracking-[0.02em] text-[var(--ink)]"
              >
                {c}
                <span aria-hidden className="text-[var(--coral)]">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-3 border-b border-[var(--ink)] text-center">
        {[
          { n: siteStats.countriesVisited, l: "Pays visités" },
          { n: siteStats.clientsPerYear, l: "Clients par an" },
          { n: "2005", l: "Fondée à Barcelone" },
        ].map((s, i) => (
          <div key={s.l} className={"p-6 md:p-10 " + (i < 2 ? "border-r border-[var(--ink)]" : "")}>
            <div className="text-4xl md:text-6xl font-bold tabular-nums leading-none">{s.n}</div>
            <div className="mt-3 text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80">
              {s.l}
            </div>
          </div>
        ))}
      </section>

      <section id="network" className="border-b border-[var(--ink)]">
        <div className="p-6 md:p-10 pb-0 md:pb-0">
          <div className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-3">
            02 / Réseau Mondial
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-3xl">
            {networkHeading}
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 mt-8">
          {networkTiles.map((g) => (
            <div
              key={g.c}
              className="group relative aspect-square overflow-hidden border-t border-[var(--ink)] border-r even:border-r-0 md:border-r md:last:border-r-0"
            >
              <img
                src={g.img}
                alt={g.c}
                loading="lazy"
                width={500}
                height={500}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
              <span className="absolute bottom-3 left-3 text-[var(--paper)] text-xs md:text-sm tracking-[0.14em] uppercase font-bold">
                {g.c}
              </span>
            </div>
          ))}
        </div>
        <div className="px-6 md:px-10 py-6 border-t border-[var(--ink)]">
          <div className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-3">
            {networkLinksCaption}
          </div>
          <div className="flex flex-wrap gap-3">
            {networkLinks.map((r) => (
              <a
                key={r.l}
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 border border-[var(--ink)] px-3 py-2 text-xs md:text-sm tracking-[0.14em] uppercase font-bold hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
              >
                <span>{r.l}</span>
                <span
                  aria-hidden
                  className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />

      <section id="csr" className="p-6 md:p-10 flex flex-col gap-6">
        <div className="text-[11px] tracking-[0.22em] uppercase">04 / RSE</div>
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-4xl">
          {csrHeading}
        </h2>
        {csrIntroCms?.subtitle && (
          <div className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
            {csrIntroCms.subtitle}
          </div>
        )}
        <p className="text-sm uppercase tracking-[0.05em] leading-relaxed max-w-3xl">{csrIntro}</p>

        <div className="flex flex-col">
          {/* Tabs Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--ink)]">
            <button
              onClick={() => setActiveCsr(activeCsr === "unicef" ? null : "unicef")}
              className={`p-6 md:p-8 text-left transition-colors flex items-center justify-between border-b md:border-b-0 md:border-r border-[var(--ink)] hover:bg-[var(--paleblue)] ${
                activeCsr === "unicef" ? "bg-[var(--paleblue)]" : ""
              }`}
            >
              <span>
                <span className="block text-xl md:text-3xl font-bold uppercase tracking-[0.05em]">
                  {csrUnicefHeading}
                </span>
                <span className="block mt-1.5 text-xs md:text-sm tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
                  {csrUnicefTag}
                </span>
              </span>
              <span
                className={`text-4xl font-light leading-none shrink-0 transition-transform duration-300 ease-out ${
                  activeCsr === "unicef" ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <button
              onClick={() => setActiveCsr(activeCsr === "co2" ? null : "co2")}
              className={`p-6 md:p-8 text-left transition-colors flex items-center justify-between hover:bg-[var(--paleblue)] ${
                activeCsr === "co2" ? "bg-[var(--paleblue)]" : ""
              }`}
            >
              <span>
                <span className="block text-xl md:text-3xl font-bold uppercase tracking-[0.05em]">
                  {csrCo2Heading}
                </span>
                <span className="block mt-1.5 text-xs md:text-sm tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
                  {csrCo2Tag}
                </span>
              </span>
              <span
                className={`text-4xl font-light leading-none shrink-0 transition-transform duration-300 ease-out ${
                  activeCsr === "co2" ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
          </div>

          {/* Full-width expanding content area */}
          <div
            className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
              activeCsr ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden border-x border-b border-[var(--ink)] border-t-0">
              <div className="p-6 md:p-10 relative">
                {activeCsr === "unicef" && (
                  <div className="animate-in fade-in zoom-in-95 duration-500">
                    <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                      {/* Left: Image */}
                      <div className="lg:col-span-2 xl:col-span-2 relative w-full h-64 lg:h-auto min-h-[300px] overflow-hidden border border-[var(--ink)] group">
                        <img
                          src={csrUnicefImages[0]}
                          alt="UNICEF field program with children"
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute bottom-4 right-4 w-24 h-24 bg-[var(--paper)] border border-[var(--ink)] p-2">
                          <img
                            src={csrUnicefImages[1]}
                            alt="Formamos parte de Pymes Amigas — UNICEF, 2025"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                      {/* Right: Content */}
                      <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm normal-case tracking-normal leading-relaxed">
                          {csrUnicefParagraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 divide-x divide-[var(--ink)] border border-[var(--ink)]">
                          {csrUnicefStats.map((stat, i) => (
                            <div key={i} className="p-4 md:p-6">
                              <div className="text-3xl md:text-5xl font-bold leading-none">
                                {stat.n}
                              </div>
                              <div className="mt-2 text-[10px] md:text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)]">
                                {stat.l}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-[var(--ink)] pt-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="group aspect-[4/3] overflow-hidden border border-[var(--ink)]">
                              <img
                                src={csrUnicefImages[2]}
                                alt="Artchitectours and UNICEF Spain sealing the Pymes Amigas partnership"
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <div className="group aspect-[4/3] overflow-hidden border border-[var(--ink)]">
                              <img
                                src={csrUnicefImages[3]}
                                alt="Signing the UNICEF Pymes Amigas agreement"
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                          </div>
                          <p className="mt-3 text-[11px] italic text-[var(--muted-foreground)]">
                            Le PDG d'Artchitectours, M. Jordi Puig, avec la membre du conseil
                            d'administration du Comité espagnol d'UNICEF, Mme Anna Folch.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeCsr === "co2" && (
                  <div className="animate-in fade-in zoom-in-95 duration-500">
                    <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                      {/* Left: Image */}
                      <div className="lg:col-span-2 xl:col-span-2 relative w-full h-64 lg:h-auto min-h-[300px] overflow-hidden border border-[var(--ink)] group">
                        <img
                          src={csrCo2Images[0]}
                          alt="Zone de conservation forestière"
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute bottom-4 right-4 w-24 h-24 bg-[var(--paper)] border border-[var(--ink)] p-2">
                          <img
                            src={csrCo2Images[1]}
                            alt="CO2 — engagés pour l'environnement"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                      {/* Right: Content */}
                      <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-6">
                        <div className="text-sm normal-case tracking-normal leading-relaxed flex flex-col gap-4">
                          <p>{csrCo2Paragraph}</p>
                          <div className="border border-[var(--ink)] overflow-x-auto">
                            <table className="w-full text-xs sm:text-sm min-w-[420px]">
                              <thead>
                                <tr className="bg-[var(--ink)] text-[var(--paper)] uppercase text-[10px] tracking-[0.1em]">
                                  <th className="text-left font-bold px-3 py-2">Voyage</th>
                                  <th className="text-left font-bold px-3 py-2">Jours</th>
                                  <th className="text-right font-bold px-3 py-2">CO₂ Compensé</th>
                                </tr>
                              </thead>
                              <tbody>
                                {csrCo2TableRows.map((row) => (
                                  <tr
                                    key={row.trip}
                                    className="border-t border-[var(--ink)] hover:bg-[var(--paleblue)] transition-colors"
                                  >
                                    <td className="px-3 py-2">{row.trip}</td>
                                    <td className="px-3 py-2">{row.days}</td>
                                    <td className="px-3 py-2 text-right font-bold text-[var(--coral)]">
                                      {row.offset}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <p>
                            Au-delà de la compensation, nous choisissons des hôtels, des restaurants
                            et des transporteurs aux pratiques responsables, privilégions les
                            itinéraires pédestres et la documentation sans papier, et intégrons la
                            visite de bâtiments certifiés <strong>LEED</strong> ou{" "}
                            <strong>BREEAM</strong> — pour explorer directement l'architecture verte
                            et la régénération urbaine dans des villes comme Copenhague, Vienne et
                            Medellín.
                          </p>
                        </div>

                        <div className="border-t border-[var(--ink)] pt-4">
                          <div className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] mb-3">
                            Projets soutenus
                          </div>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                            {[
                              {
                                src: csrCo2Images[2],
                                alt: "Architecture verte à Copenhague",
                                label: "Copenhague",
                              },
                              {
                                src: csrCo2Images[3],
                                alt: "Conservation communautaire en Amazonie",
                                label: "Amazonie",
                              },
                              {
                                src: csrCo2Images[4],
                                alt: "Énergie éolienne renouvelable",
                                label: "Parc éolien",
                              },
                              {
                                src: csrCo2Images[5],
                                alt: "Protection de l'habitat des ara",
                                label: "Ara",
                              },
                              {
                                src: csrCo2Images[6],
                                alt: "Culture durable de café",
                                label: "Café",
                              },
                              {
                                src: csrCo2Images[7],
                                alt: "Protection de l'habitat des gorilles",
                                label: "Gorilles",
                              },
                              {
                                src: csrCo2Images[8],
                                alt: "Protection des zones humides",
                                label: "Zones humides",
                              },
                            ].map((p) => (
                              <div
                                key={p.alt}
                                className="group relative aspect-square overflow-hidden border border-[var(--ink)]"
                              >
                                <img
                                  src={p.src}
                                  alt={p.alt}
                                  loading="lazy"
                                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-[var(--ink)]/90 text-[var(--paper)] text-[9px] sm:text-[10px] tracking-[0.12em] uppercase font-bold text-center py-1.5">
                                  {p.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-6 w-full pt-4">
          {csrPrinciples.map((c) => (
            <div key={c.t} className="border-t border-[var(--ink)] pt-4">
              <div className="text-sm font-bold uppercase tracking-[0.05em]">{c.t}</div>
              <p className="mt-2 text-sm normal-case tracking-normal leading-relaxed text-[var(--muted-foreground)]">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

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
import { fetchSiteStats, fetchCmsPage, getCmsSection, getCmsSectionItems } from "@/lib/api";

export const Route = createFileRoute("/about")({
  loader: async () => {
    const [siteStats, cmsPage] = await Promise.all([fetchSiteStats(), fetchCmsPage("about", "fr")]);
    return { siteStats, cmsPage };
  },
  head: () => ({
    meta: [
      { title: "À Propos — Artchitectours" },
      { name: "description", content: "Agence de voyages spécialisée conçue par des architectes. Notre mission, nos avis et notre RSE." },
      { property: "og:title", content: "À Propos — Artchitectours" },
      { property: "og:description", content: "Agence de voyages spécialisée conçue par des architectes." },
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
  "COAC · Catalogne", "CTAV · Valence", "ETSAB Barcelone", "UPC", "UIC Barcelone",
  "Université Mackenzie", "American Institute of Architects", "Fondation Mies van der Rohe",
  "Boscolo Travel Inside", "American Express",
];
const DEFAULT_NETWORK_LINKS = [
  { l: "Anglais", href: "https://www.artchitectours.com/" },
  { l: "Espagne", href: "https://artchitectours.es" },
  { l: "France", href: "https://artchitectours.fr" },
  { l: "Catalogne", href: "https://artchitectours.cat" },
  { l: "Brésil", href: "https://artchitectours.com.br" },
];
const DEFAULT_CSR_PRINCIPLES = [
  { t: "Voyage durable", body: "Nous privilégions des options de voyage respectueuses de l'environnement et soutenons les entreprises locales pour réduire notre empreinte carbone." },
  { t: "Connexion communautaire", body: "Nos circuits sont conçus pour respecter les cultures locales et favoriser un engagement sincère auprès des communautés." },
  { t: "Éducation et sensibilisation", body: "Nous sensibilisons à la conservation architecturale et au design durable grâce à nos programmes de voyage." },
  { t: "Partenariats locaux", body: "Une partie de nos bénéfices est allouée à des organisations locales axées sur la conservation, l'éducation et le développement communautaire." },
  { t: "Développement des employés", body: "Nous investissons dans la formation de notre propre équipe, de sorte qu'une pratique socialement responsable anime chaque voyage que nous concevons." },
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
  const missionHeading = missionCms?.title || "Votre partenaire pour voyages et événements à travers le monde";
  const missionParagraphs = missionCms?.body ? missionCms.body.split("\n\n") : DEFAULT_MISSION_PARAGRAPHS;

  const logoMarqueeCms = getCmsSection(cmsPage, "logo_marquee");
  const logoMarqueeCaption = logoMarqueeCms?.subtitle || "Reconnu par les écoles d'architecture, agences et institutions du monde entier";
  const logoMarqueeItems = logoMarqueeCms?.title ? logoMarqueeCms.title.split(" · ") : DEFAULT_LOGO_MARQUEE;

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
    networkLinksCms?.subtitle || "Nous gérons également des sites dédiés en langues locales — chaque lien ouvre un site Artchitectours indépendant";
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
    : [co2Img, co2Badge, copenhagen, partnerAmazon, partnerWind, partnerMacaws, partnerCoffee, partnerGorilla, partnerLake];

  const csrCo2TableCms = getCmsSection(cmsPage, "csr_co2_table");
  const csrCo2TableRows = csrCo2TableCms?.items?.length
    ? csrCo2TableCms.items.map((i) => ({ trip: i.title || "", days: i.subtitle || "", offset: i.body || "" }))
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

      <section id="company" id-alias="agency" className="scroll-mt-14 grid grid-cols-1 lg:grid-cols-2 border-b border-[var(--ink)]">
        <span id="agency" className="sr-only" />
        <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--ink)] flex flex-col justify-between gap-10">
          <div>
            <div className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-3">1/ Company / Agency</div>
            <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">{missionHeading}</h2>
          </div>
          <div className="border-t border-[var(--ink)] pt-4">
            <div className="text-4xl md:text-5xl font-bold leading-none">2005</div>
            <div className="mt-2 text-xs md:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--ink)]/80">Founded in Barcelona, still headquartered there today</div>
          </div>
        </div>
        <div className="p-6 md:p-10 text-sm md:text-base uppercase tracking-[0.05em] leading-relaxed flex flex-col gap-4 font-medium">
          {missionParagraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      {/* SECTION CLIENTS (#client) */}
      <ClientSection cmsPage={cmsPage} />

      

      <section className="border-b border-[var(--ink)] py-6">
        <div className="px-6 md:px-10 text-xs font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-4">
          {logoMarqueeCaption}
        </div>
        <div className="marquee-viewport relative overflow-hidden">
          <div className="marquee-track items-center pl-4">
            {[...logoMarqueeItems, ...logoMarqueeItems].map((c, i) => (
              <span key={i} className="inline-flex items-center gap-6 text-lg md:text-2xl font-bold uppercase tracking-[0.02em] text-[var(--ink)]">
                {c}
                <span aria-hidden className="text-[var(--coral)]">·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-3 border-b border-[var(--ink)] text-center">
        {[
          { n: siteStats.countriesVisited, l: "Countries visited" },
          { n: siteStats.clientsPerYear, l: "Clients per year" },
          { n: "2005", l: "Founded in Barcelona" },
        ].map((s, i) => (
          <div key={s.l} className={"p-6 md:p-10 " + (i < 2 ? "border-r border-[var(--ink)]" : "")}>
            <div className="text-4xl md:text-6xl font-bold tabular-nums leading-none">{s.n}</div>
            <div className="mt-3 text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80">{s.l}</div>
          </div>
        ))}
      </section>


      <ReviewsSection />

      {/* 4/ BOOKING CONDITIONS SECTION (#conditions) */}
      <BookingConditionsSection cmsPage={cmsPage} />

      <section id="csr" className="scroll-mt-14 p-6 md:p-10 flex flex-col gap-6">
        <div className="text-[11px] tracking-[0.22em] uppercase">5/ CSR</div>
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-4xl">
          {csrHeading}
        </h2>
        {csrIntroCms?.subtitle && (
          <div className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">{csrIntroCms.subtitle}</div>
        )}
        <p className="text-sm uppercase tracking-[0.05em] leading-relaxed max-w-3xl">
          {csrIntro}
        </p>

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
                <span className="block text-xl md:text-3xl font-bold uppercase tracking-[0.05em]">{csrUnicefHeading}</span>
                <span className="block mt-1.5 text-xs md:text-sm tracking-[0.22em] uppercase text-[var(--muted-foreground)]">{csrUnicefTag}</span>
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
                <span className="block text-xl md:text-3xl font-bold uppercase tracking-[0.05em]">{csrCo2Heading}</span>
                <span className="block mt-1.5 text-xs md:text-sm tracking-[0.22em] uppercase text-[var(--muted-foreground)]">{csrCo2Tag}</span>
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
                          {csrUnicefParagraphs.map((p, i) => <p key={i}>{p}</p>)}
                        </div>

                        <div className="grid grid-cols-2 divide-x divide-[var(--ink)] border border-[var(--ink)]">
                          {csrUnicefStats.map((stat, i) => (
                            <div key={i} className="p-4 md:p-6">
                              <div className="text-3xl md:text-5xl font-bold leading-none">{stat.n}</div>
                              <div className="mt-2 text-[10px] md:text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)]">{stat.l}</div>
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
                            Le PDG d'Artchitectours, M. Jordi Puig, avec la membre du conseil d'administration du Comité espagnol d'UNICEF, Mme Anna Folch.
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
                                    <td className="px-3 py-2 text-right font-bold text-[var(--coral)]">{row.offset}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <p>
                            Au-delà de la compensation, nous choisissons des hôtels, des restaurants et des transporteurs aux pratiques responsables, privilégions les itinéraires pédestres et la documentation sans papier, et intégrons la visite de bâtiments certifiés <strong>LEED</strong> ou <strong>BREEAM</strong> — pour explorer directement l'architecture verte et la régénération urbaine dans des villes comme Copenhague, Vienne et Medellín.
                          </p>
                        </div>

                        <div className="border-t border-[var(--ink)] pt-4">
                          <div className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] mb-3">
                            Projets soutenus
                          </div>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                            {[
                              { src: csrCo2Images[2], alt: "Architecture verte à Copenhague", label: "Copenhague" },
                              { src: csrCo2Images[3], alt: "Conservation communautaire en Amazonie", label: "Amazonie" },
                              { src: csrCo2Images[4], alt: "Énergie éolienne renouvelable", label: "Parc éolien" },
                              { src: csrCo2Images[5], alt: "Protection de l'habitat des ara", label: "Ara" },
                              { src: csrCo2Images[6], alt: "Culture durable de café", label: "Café" },
                              { src: csrCo2Images[7], alt: "Protection de l'habitat des gorilles", label: "Gorilles" },
                              { src: csrCo2Images[8], alt: "Protection des zones humides", label: "Zones humides" },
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
              <p className="mt-2 text-sm normal-case tracking-normal leading-relaxed text-[var(--muted-foreground)]">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

const CLIENT_LIST: { name: string; category: "Institutions & Ordres" | "Universités & Écoles" | "Agences d'Architecture & Design" | "Entreprises & Réseaux de Voyage"; location: string }[] = [
  // Institutions & Ordres
  { name: "American Institute of Architecture (AIA)", category: "Institutions & Ordres", location: "États-Unis" },
  { name: "Col·legi d’Arquitectes de Catalunya (COAC)", category: "Institutions & Ordres", location: "Espagne" },
  { name: "Col·legi d’arquitectes i aparelladors de Girona", category: "Institutions & Ordres", location: "Espagne" },
  { name: "Official Associate of Architects of the Balearic Islands (COAIB)", category: "Institutions & Ordres", location: "Espagne" },
  { name: "Territorial College of Architects of Valencia (CTAV)", category: "Institutions & Ordres", location: "Espagne" },
  { name: "Official College of Architects of Zaragoza", category: "Institutions & Ordres", location: "Espagne" },
  { name: "College of architects of Castilla la Mancha", category: "Institutions & Ordres", location: "Espagne" },
  { name: "Colegio de Arquitectos de Jaén", category: "Institutions & Ordres", location: "Espagne" },
  { name: "ASBEA (Brésil)", category: "Institutions & Ordres", location: "Brésil" },
  { name: "Fondation Mies Van Der Rohe", category: "Institutions & Ordres", location: "Espagne" },
  { name: "Centre d'Éducation Technologique du Luxembourg (CTEL)", category: "Institutions & Ordres", location: "Luxembourg" },
  { name: "Ministère de l’Éducation nationale et Formation professionnelle (MEF)", category: "Institutions & Ordres", location: "France" },
  { name: "General Mutuality of Civil Servants (MUFACE)", category: "Institutions & Ordres", location: "Espagne" },

  // Universités & Écoles
  { name: "École Technique Supérieure d'Architecture de Barcelone (ETSAB)", category: "Universités & Écoles", location: "Espagne" },
  { name: "Universitat Politècnica de Catalunya (UPC)", category: "Universités & Écoles", location: "Espagne" },
  { name: "Universitat Internacional de Catalunya (UIC)", category: "Universités & Écoles", location: "Espagne" },
  { name: "ELISAVA (École Supérieure de Design)", category: "Universités & Écoles", location: "Espagne" },
  { name: "École d'Architecture de l'UCAM (Murcie)", category: "Universités & Écoles", location: "Espagne" },
  { name: "Université Européenne de Madrid", category: "Universités & Écoles", location: "Espagne" },
  { name: "DEDAB Delegació d'Estudiants de l'ETSAB", category: "Universités & Écoles", location: "Espagne" },
  { name: "IED Institut Européen de Design – Barcelone", category: "Universités & Écoles", location: "Espagne" },
  { name: "Technische Universität Carolo-Wilhelmina", category: "Universités & Écoles", location: "Allemagne" },
  { name: "Université de Technologie de Compiègne", category: "Universités & Écoles", location: "France" },
  { name: "Université Mackenzie (Sao Paulo)", category: "Universités & Écoles", location: "Brésil" },
  { name: "Université Internationale d'Architecture de Mexico D.F.", category: "Universités & Écoles", location: "Mexique" },
  { name: "Musée d'Art Moderne & Institut de Chicago", category: "Universités & Écoles", location: "États-Unis" },

  // Agences d'Architecture & Design
  { name: "Rogers Stirk Harbour + Partners", category: "Agences d'Architecture & Design", location: "Royaume-Uni" },
  { name: "Mosche Tzur Architects Urbanists", category: "Agences d'Architecture & Design", location: "Israël" },
  { name: "ACK arkitekter mnal npa", category: "Agences d'Architecture & Design", location: "Norvège" },
  { name: "AEBI & Vincent Architecten sia AG", category: "Agences d'Architecture & Design", location: "Suisse" },
  { name: "Arqs. Jason & Zeiguer", category: "Agences d'Architecture & Design", location: "Amérique du Sud" },
  { name: "Aspan Viak", category: "Agences d'Architecture & Design", location: "Norvège" },
  { name: "BAC Barcelone", category: "Agences d'Architecture & Design", location: "Espagne" },
  { name: "Brunamonti Construzioni", category: "Agences d'Architecture & Design", location: "Italie" },
  { name: "Groupe DHV", category: "Agences d'Architecture & Design", location: "Pays-Bas" },
  { name: "Håheim Prosjekt as", category: "Agences d'Architecture & Design", location: "Finlande" },
  { name: "Team M architekten", category: "Agences d'Architecture & Design", location: "Allemagne" },
  { name: "Technal", category: "Agences d'Architecture & Design", location: "International" },
  { name: "Absolute Constructions S.A.", category: "Agences d'Architecture & Design", location: "Europe" },
  { name: "Magazine Habitat Futura", category: "Agences d'Architecture & Design", location: "Espagne" },

  // Entreprises & Réseaux de Voyage
  { name: "American Express", category: "Entreprises & Réseaux de Voyage", location: "International" },
  { name: "Omnitel (HP)", category: "Entreprises & Réseaux de Voyage", location: "International" },
  { name: "Lastminute.com", category: "Entreprises & Réseaux de Voyage", location: "International" },
  { name: "Metrovacesa", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Boscolo Travel Inside", category: "Entreprises & Réseaux de Voyage", location: "Italie" },
  { name: "Grimm Touristik Wetzlar GTW", category: "Entreprises & Réseaux de Voyage", location: "Allemagne" },
  { name: "Intercruises", category: "Entreprises & Réseaux de Voyage", location: "International" },
  { name: "Ábacco International", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Acting & Vita", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Archmedium", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "DIBA – Turisme Industrial", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Emotion Store", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "ICONO Serveis Culturals", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "OH-Barcelona", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "OKsions", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Original Destination Promotors & Consulting", category: "Entreprises & Réseaux de Voyage", location: "Europe" },
  { name: "Hôpital Plató", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Rock", category: "Entreprises & Réseaux de Voyage", location: "Europe" },
  { name: "She – Spanish Heritage", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Transeurope", category: "Entreprises & Réseaux de Voyage", location: "Europe" },
  { name: "Triangulo Marketing Group", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
  { name: "Trips Olympia – Madrid", category: "Entreprises & Réseaux de Voyage", location: "Espagne" },
];

const FRENCH_CATEGORY_LABELS: Record<string, string> = {
  "Institutions & Colleges": "Institutions & Ordres",
  "Universities & Schools": "Universités & Écoles",
  "Architecture & Design Firms": "Agences d'Architecture & Design",
  "Corporate & Travel Networks": "Entreprises & Réseaux de Voyage",
  "Institutions & Ordres": "Institutions & Ordres",
  "Universités & Écoles": "Universités & Écoles",
  "Agences d'Architecture & Design": "Agences d'Architecture & Design",
  "Entreprises & Réseaux de Voyage": "Entreprises & Réseaux de Voyage",
};

function getFrenchCategoryLabel(catKey: string): string {
  return FRENCH_CATEGORY_LABELS[catKey] || catKey;
}

function translateLocationFrench(loc: string): string {
  const map: Record<string, string> = {
    "USA": "États-Unis",
    "Spain": "Espagne",
    "UK": "Royaume-Uni",
    "France": "France",
    "Germany": "Allemagne",
    "Norway": "Norvège",
    "Switzerland": "Suisse",
    "Italy": "Italie",
    "Netherlands": "Pays-Bas",
    "Finland": "Finlande",
    "Luxembourg": "Luxembourg",
    "Mexico": "Mexique",
    "Brazil": "Brésil",
    "South America": "Amérique du Sud",
    "Global": "International",
    "Europe": "Europe",
    "UK / Global": "Royaume-Uni / International",
    "Barcelona": "Barcelone",
    "Israel": "Israël",
    "International": "International",
  };
  return map[loc] || loc;
}

function ClientSection({ cmsPage }: { cmsPage?: any }) {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "All", label: "Tous les Clients" },
    { id: "Institutions & Ordres", label: "Institutions & Ordres" },
    { id: "Universités & Écoles", label: "Universités & Écoles" },
    { id: "Agences d'Architecture & Design", label: "Agences d'Architecture & Design" },
    { id: "Entreprises & Réseaux de Voyage", label: "Entreprises & Réseaux de Voyage" },
  ];

  const clientsIntroCms = getCmsSection(cmsPage, "clients_intro");
  const eyebrow = "2/ Clients";
  const title = "Reconnu par les Ordres, Universités & Agences Internationales";
  const preamble = "Nos principaux clients sont des agences d'architecture, des ordres d'architectes et des universités d'architecture, ainsi que des agences de tourisme et d'événements — tous à la recherche de voyages thématiques d'architecture et non d'un simple voyage touristique. Nos services spécialisés dans les programmes d'architecture, d'art et de design sont parfaitement adaptés aux besoins spécifiques de nos clients, offrant une haute valeur ajoutée à chaque programme organisé.";

  const featuredCmsSec = getCmsSection(cmsPage, "clients_featured");
  const featuredTitle = "Partenaires Institutionnels en Vedette";
  const featuredPartners = [
    { name: "American Institute of Architecture (AIA)", tag: "Association Professionnelle", loc: "États-Unis" },
    { name: "Col·legi d’Arquitectes de Catalunya (COAC)", tag: "Ordre des Architectes", loc: "Espagne" },
    { name: "Fondation Mies Van Der Rohe", tag: "Fondation Culturelle", loc: "Barcelone" },
    { name: "ETSAB — École d'Architecture", tag: "Faculté Universitaire", loc: "Barcelone" },
    { name: "Rogers Stirk Harbour + Partners", tag: "Agence d'Architecture", loc: "Royaume-Uni / International" },
    { name: "American Express", tag: "Entreprise Internationale", loc: "International" },
  ];

  const clientList = CLIENT_LIST;

  const ctaEyebrow = "Programmes Architecturaux & Incentives Sur Mesure";
  const ctaQuote = '"Laissez-nous travailler sur votre activité ou incentive et nous dépasserons vos attentes !"';

  const filteredClients = clientList.filter((client) => {
    const rawCat = client.category || "";
    const labelCat = getFrenchCategoryLabel(rawCat);

    const matchesCat =
      selectedCat === "All" ||
      rawCat === selectedCat ||
      labelCat === selectedCat ||
      (selectedCat as string) === "Institutions & Ordres" && ((rawCat as string) === "Institutions & Colleges" || (rawCat as string) === "Institutions & Ordres") ||
      (selectedCat as string) === "Universités & Écoles" && ((rawCat as string) === "Universities & Schools" || (rawCat as string) === "Universités & Écoles") ||
      (selectedCat as string) === "Agences d'Architecture & Design" && ((rawCat as string) === "Architecture & Design Firms" || (rawCat as string) === "Agences d'Architecture & Design") ||
      (selectedCat as string) === "Entreprises & Réseaux de Voyage" && ((rawCat as string) === "Corporate & Travel Networks" || (rawCat as string) === "Entreprises & Réseaux de Voyage");

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      client.name.toLowerCase().includes(query) ||
      client.location.toLowerCase().includes(query) ||
      labelCat.toLowerCase().includes(query) ||
      rawCat.toLowerCase().includes(query);

    return matchesCat && matchesSearch;
  });

  return (
    <section id="clients" id-alias="client" className="scroll-mt-14 border-b border-[var(--ink)] p-6 md:p-12 flex flex-col gap-10 bg-[var(--paper)]">
      <span id="client" className="sr-only" />
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--ink)] pb-8">
        <div>
          <div className="text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[var(--coral)] mb-2">
            {eyebrow}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] tracking-tight">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 border border-[var(--ink)] text-xs font-bold uppercase tracking-[0.14em] bg-[var(--paleblue)] text-[var(--ink)]">
            60+ Partenaires Mondiaux
          </span>
          <span className="px-3 py-1.5 border border-[var(--ink)] text-xs font-bold uppercase tracking-[0.14em] bg-[var(--ink)] text-[var(--paper)]">
            Depuis 2005
          </span>
        </div>
      </div>

      <div className="text-sm md:text-base uppercase tracking-[0.05em] leading-relaxed max-w-4xl font-medium text-[var(--ink)]/90">
        {preamble}
      </div>

      <div className="border border-[var(--ink)] bg-[oklch(0.98_0.002_90)] p-6 md:p-8">
        <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--coral)] mb-4">
          {featuredTitle}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {featuredPartners.map((fp, i) => (
            <div
              key={i}
              className="p-4 border border-[var(--ink)] bg-[var(--paper)] flex flex-col justify-between gap-3 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--coral)] font-bold">
                  {fp.tag}
                </span>
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase px-2 py-0.5 border border-[var(--ink)]/40 text-[var(--ink)]/70">
                  {fp.loc}
                </span>
              </div>
              <div className="font-bold text-sm uppercase tracking-[0.02em] text-[var(--ink)]">
                {fp.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center border-t border-b border-[var(--ink)] py-5">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all border ${
                selectedCat === cat.id
                  ? "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)] shadow-sm"
                  : "bg-transparent text-[var(--ink)] border-[var(--ink)]/40 hover:border-[var(--ink)] hover:bg-[var(--paleblue)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <input
            type="text"
            placeholder="Rechercher des clients ou des lieux..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 text-xs uppercase font-bold tracking-[0.1em] border border-[var(--ink)] bg-transparent text-[var(--ink)] focus:outline-none focus:bg-[var(--paleblue)] placeholder:text-[var(--ink)]/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredClients.map((client, idx) => (
          <div
            key={idx}
            className="group p-5 border border-[var(--ink)]/30 hover:border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--paleblue)] transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--coral)]" />
              <span className="text-[10px] font-mono font-bold tracking-[0.14em] uppercase px-2 py-0.5 border border-[var(--ink)]/30 text-[var(--ink)]/80">
                {translateLocationFrench(client.location)}
              </span>
            </div>
            <div>
              <h3 className="font-bold text-sm uppercase tracking-[0.02em] leading-snug group-hover:text-[var(--coral)] transition-colors">
                {client.name}
              </h3>
              <div className="mt-2 text-[10px] font-mono uppercase text-[var(--ink)]/60 tracking-wider">
                {getFrenchCategoryLabel(client.category)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-[var(--ink)] p-8 bg-[var(--ink)] text-[var(--paper)] flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--coral)] mb-2">
            {ctaEyebrow}
          </div>
          <p className="text-lg md:text-xl font-bold uppercase tracking-[0.03em] max-w-2xl">
            {ctaQuote}
          </p>
        </div>
        <CTAButton to="/contact" variant="coral">Demander une Proposition Client →</CTAButton>
      </div>
    </section>
  );
}

function BookingConditionsSection({ cmsPage }: { cmsPage?: any }) {
  const [activeTab, setActiveTab] = useState<"travel" | "getaways" | "legal">("travel");

  const bookingIntroCms = getCmsSection(cmsPage, "booking_intro");
  const eyebrow = bookingIntroCms?.subtitle || "04 / Conditions & Politiques";
  const title = bookingIntroCms?.title || "Conditions de Réservation";
  const preambleParagraphs = bookingIntroCms?.body
    ? bookingIntroCms.body.split("\n\n").filter(Boolean)
    : [
        "Nos circuits, événements et programmes de voyage s'adressent principalement à la mise à jour des compétences professionnelles des architectes, ingénieurs, entreprises et organisations, ainsi qu'aux voyages d'études universitaires.",
        "Arquitectura Lúdica S.L. agit en tant qu'organisateur de l'ensemble du voyage, de la visite guidée ou de l'événement (licence d'agence de voyages GC-002939), avec le droit de sous-traiter aux agences de voyages, voyagistes et prestataires tous les services nécessaires (vols, hôtels, bus, restaurants, etc.).",
        "Les visites incluent un programme professionnel complet conçu spécifiquement pour les architectes, permettant de déduire les frais de voyage. Les visites et voyages s'effectuent avec un nombre minimum stipulé de participants.",
      ];

  const travelRulesCms = getCmsSectionItems(cmsPage, "booking_travel_rules");
  const travelRules = travelRulesCms.length > 0
    ? travelRulesCms.map((it) => ({ title: it.title || "", body: it.body || "" }))
    : [
        { title: "1) Approbation de l'Offre par Écrit:", body: "Le client approuve par écrit, via formulaire d'inscription ou e-mail, l'offre émise par Arquitectura Lúdica S.L. communiquée par site web ou PDF. L'approbation de l'offre est contraignante pour le client." },
        { title: "2) Paiement du Circuit:", body: "Le client doit régler le prix de la totalité du circuit réservé auprès d'Arquitectura Lúdica S.L. après confirmation de la disponibilité. Dès réception de ce paiement, la commande devient ferme pour le Voyagiste." },
        { title: "3) Minimum de Participants:", body: "S'il n'y a pas le nombre minimum de participants requis pour le voyage à la date spécifiée pour chaque voyage, celui-ci sera annulé et le paiement de la réservation effectué à Arquitectura Lúdica S.L. sera remboursé." },
        { title: "4) Annulation pour Défaut de Paiement:", body: "Si le client ne réalise pas les paiements de l'offre émise par le Voyagiste après approbation, le voyagiste a le droit d'annuler le contrat et de facturer des frais d'annulation." },
        { title: "6) Ajustements d'Horaires:", body: "Le voyagiste se réserve le droit de modifier les horaires en fonction de la disponibilité des services et des conditions météorologiques." },
        { title: "7) Tarification par Taille de Groupe:", body: "Les prix indiqués sont par personne pour un groupe d'une taille minimale spécifiée." },
        { title: "8) Exclusions de TVA:", body: "Tous les prix indiqués s'entendent hors TVA." },
        { title: "9) Révisions Sous-Traitants:", body: "Arquitectura Lúdica S.L. se réserve le droit de réviser les prix en cas de variations imprévues des prix des sous-traitants." },
        { title: "10) Force Majeure:", body: "Droits de modification des dates sans responsabilité en cas de force majeure (ex. grèves du personnel des compagnies aériennes)." },
        { title: "11) Révision des Prix & Dates:", body: "Les prix des voyages combinés peuvent être révisés jusqu'à 20 jours avant le départ en cas de variations des taux de change, transports, taxes ou carburants." },
      ];

  const travelPenaltiesSec = getCmsSection(cmsPage, "booking_travel_penalties");
  const travelPenaltiesItems = getCmsSectionItems(cmsPage, "booking_travel_penalties");
  const travelPenaltiesTitle = travelPenaltiesSec?.subtitle || "5) Politique d'Annulation & Barème de Pénalités (Services de Voyage)";
  const travelPenaltiesFootnote = travelPenaltiesSec?.body || "*Une fois les billets d'avion émis, ils génèrent 100% de frais, sauf si le tarif autorise des modifications ou des remboursements totaux/partiels selon les conditions du fournisseur.";
  const travelPenalties = travelPenaltiesItems.length > 0
    ? travelPenaltiesItems.map((it) => ({ period: it.title || "", fee: it.body || "" }))
    : [
        { period: "Plus de 90 jours", fee: "15% du prix" },
        { period: "De 65 à 90 jours", fee: "25% du prix" },
        { period: "De 32 à 64 jours", fee: "75% du prix" },
        { period: "De 15 à 31 jours", fee: "85% du prix" },
        { period: "De 7 à 14 jours", fee: "95% du prix" },
        { period: "Moins de 7 jours", fee: "100% du prix" },
      ];

  const toursRulesCms = getCmsSectionItems(cmsPage, "booking_tours_rules");
  const toursRules = toursRulesCms.length > 0
    ? toursRulesCms.map((it) => ({ title: it.title || "", body: it.body || "" }))
    : [
        { title: "1) Approbation de l'Offre par Écrit:", body: "Le client doit approuver par écrit (par e-mail ou contrat) l'offre émise par Artchitectours. L'approbation de l'offre est contraignante pour le client." },
        { title: "2) Acompte de 50%:", body: "Le client doit régler 50% du prix de l'ensemble du circuit contracté par écrit à titre d'acompte avant la visite, après confirmation de la disponibilité." },
        { title: "3) Second Paiement & Majoration:", body: "Le second paiement des services contractés doit être effectué au plus tard 10 jours avant la date du tour. Les visites les dimanches et jours fériés sont soumises à une majoration de 20%." },
        { title: "4) Droits en cas de Défaut de Paiement:", body: "Si le client ne complète pas les paiements, Artchitectours se réserve le droit d'annuler le contrat et d'appliquer les frais d'annulation correspondants." },
      ];

  const toursPenaltiesSec = getCmsSection(cmsPage, "booking_tours_penalties");
  const toursPenaltiesItems = getCmsSectionItems(cmsPage, "booking_tours_penalties");
  const toursPenaltiesTitle = toursPenaltiesSec?.subtitle || "5) Politique d'Annulation & Barème de Pénalités (Visites Guidées & Échappées)";
  const toursPenaltiesNotice = toursPenaltiesSec?.body || "Juridiction Légale : Tout litige sera exclusivement tranché devant le Tribunal de Justice de Barcelone en Espagne.";
  const toursPenalties = toursPenaltiesItems.length > 0
    ? toursPenaltiesItems.map((it) => ({ period: it.title || "", fee: it.body || "" }))
    : [
        { period: "Plus de 30 jours", fee: "Sans frais (0%)" },
        { period: "De 15 à 30 jours", fee: "50% du prix" },
        { period: "De 8 à 14 jours", fee: "75% du prix" },
        { period: "De 2 à 7 jours", fee: "90% du prix" },
        { period: "Moins de 2 jours", fee: "100% du prix" },
      ];

  const legalCardsCms = getCmsSectionItems(cmsPage, "booking_legal");
  const legalCards = legalCardsCms.length > 0
    ? legalCardsCms.map((it) => ({ title: it.title || "", body: it.body || "" }))
    : [
        { title: "Avis sur la Loi sur les Voyages Arrhes & Forfaits", body: "Les itinéraires ne constituent pas un forfait touristique au sens de la Loi sur les Voyages Combinés ; par conséquent, les conditions générales relatives aux voyages à forfait ne s'appliquent pas, notamment le droit des participants d'annuler un voyage gratuitement ou contre des frais de dossier. Les clauses 5 s'appliquent à toutes les annulations." },
        { title: "Exclusions & Documentation Personnelle", body: "Exclusions : Visas, taxes d'aéroport, taxes d'entrée/sortie, certificats de vaccination, frais de parking, extras (cafés, vins, spiritueux, eaux minérales), régimes alimentaires spécifiques, blanchisserie et repassage, services hôteliers optionnels.\n\nResponsabilité de l'Utilisateur : Tous les utilisateurs (y compris les enfants) doivent tenir en règle leurs documents personnels, familiaux, visas et sanitaires (passeport ou carte d'identité). L'agence décline toute responsabilité en cas de non-conformité des documents." },
        { title: "Assurance Voyage Recommandée", body: "Nous recommandons vivement à tous les clients et participants de souscrire une assurance voyage complète couvrant les frais d'annulation, les urgences médicales et l'interruption de voyage avant le départ." },
      ];

  return (
    <section id="conditions" className="scroll-mt-14 border-b border-[var(--ink)] p-6 md:p-10 flex flex-col gap-8 bg-[var(--paper)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--ink)] pb-6">
        <div>
          <div className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--coral)] mb-2">{eyebrow}</div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">{title}</h2>
        </div>
        <div className="px-3 py-1.5 border border-[var(--ink)] bg-[var(--paleblue)] text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink)]">
          Licence d'Agence de Voyage Légale: GC-002939 · Arquitectura Lúdica S.L.
        </div>
      </div>

      <div className="p-6 border border-[var(--ink)] bg-[oklch(0.98_0.002_90)] flex flex-col gap-3 text-xs md:text-sm uppercase tracking-[0.05em] leading-relaxed font-medium">
        {preambleParagraphs.map((p, i) => (
          <p key={i} className={i === preambleParagraphs.length - 1 ? "text-[var(--coral)] font-bold" : ""}>
            {p}
          </p>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--ink)]">
        <button
          onClick={() => setActiveTab("travel")}
          className={`p-4 text-left font-bold text-xs md:text-sm uppercase tracking-[0.1em] border-b md:border-b-0 md:border-r border-[var(--ink)] transition-colors ${
            activeTab === "travel" ? "bg-[var(--ink)] text-[var(--paper)]" : "hover:bg-[var(--paleblue)]"
          }`}
        >
          01. Services de Voyage (Programmes Combinés)
        </button>
        <button
          onClick={() => setActiveTab("getaways")}
          className={`p-4 text-left font-bold text-xs md:text-sm uppercase tracking-[0.1em] border-b md:border-b-0 md:border-r border-[var(--ink)] transition-colors ${
            activeTab === "getaways" ? "bg-[var(--ink)] text-[var(--paper)]" : "hover:bg-[var(--paleblue)]"
          }`}
        >
          02. Visites Guidées & Échappées
        </button>
        <button
          onClick={() => setActiveTab("legal")}
          className={`p-4 text-left font-bold text-xs md:text-sm uppercase tracking-[0.1em] transition-colors ${
            activeTab === "legal" ? "bg-[var(--ink)] text-[var(--paper)]" : "hover:bg-[var(--paleblue)]"
          }`}
        >
          03. Juridiction Légale & Exclusions
        </button>
      </div>

      {activeTab === "travel" && (
        <div className="flex flex-col gap-6 text-xs md:text-sm uppercase tracking-[0.04em] leading-relaxed font-medium">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {travelRules.map((rule, idx) => (
              <div key={idx} className="p-4 border border-[var(--ink)]">
                <span className="font-bold text-[var(--coral)] mr-2">{rule.title}</span>
                {rule.body}
              </div>
            ))}
          </div>

                    {/* Redesigned Penalty Fee Section */}
          <div className="border border-[var(--ink)] bg-[var(--paper)] overflow-hidden">
            <div className="p-4 md:p-5 bg-[var(--ink)] text-[var(--paper)] flex flex-wrap items-center justify-between gap-3">
              <div className="font-bold text-xs md:text-sm uppercase tracking-[0.14em]">
                {travelPenaltiesTitle}
              </div>
              <span className="px-2.5 py-1 bg-[var(--coral)] text-[var(--paper)] text-[10px] md:text-xs font-mono font-bold uppercase tracking-wider">
                Barème des Pénalités
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--ink)] bg-[var(--paper)]">
              {/* Left Column: Context & Airfare warning */}
              <div className="lg:col-span-5 p-5 md:p-6 flex flex-col justify-between gap-6 bg-[oklch(0.99_0.002_90)]">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[var(--paleblue)] border border-[var(--ink)] text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    <span>📋</span>
                    <span>Notification Écrite Requise</span>
                  </div>
                  <p className="text-xs md:text-sm font-sans normal-case tracking-normal leading-relaxed text-[var(--ink)]/85">
                    Le client a le droit d'annuler la commande par écrit. Le client doit régler des frais d'annulation déterminés par le délai préalable au début du programme.
                  </p>
                </div>

                <div className="p-4 border border-[var(--ink)] bg-[var(--paleblue)] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--coral)]">
                    <span>✈️</span>
                    <span>Conditions Billets d'Avion</span>
                  </div>
                  <p className="text-xs font-mono leading-relaxed text-[var(--ink)]/80">
                    {travelPenaltiesFootnote}
                  </p>
                </div>
              </div>

              {/* Right Column: Balanced Structured Scale Table */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="grid grid-cols-12 bg-[var(--paleblue)] border-b border-[var(--ink)] px-5 py-3 text-xs font-bold uppercase tracking-wider">
                  <span className="col-span-7 text-[var(--ink)]">Délai Avant le Départ</span>
                  <span className="col-span-5 text-right text-[var(--coral)]">Frais d'Annulation (% du Prix)</span>
                </div>
                <div className="divide-y divide-[var(--ink)] flex-1">
                  {travelPenalties.map((row, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 items-center px-5 py-3.5 text-xs md:text-sm hover:bg-[var(--paleblue)]/40 transition-colors"
                    >
                      <div className="col-span-7 font-bold uppercase tracking-wide flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[var(--coral)] shrink-0" />
                        <span className="text-[var(--ink)]">{row.period}</span>
                      </div>
                      <div className="col-span-5 text-right font-mono font-extrabold text-sm md:text-base text-[var(--coral)]">
                        {row.fee}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "getaways" && (
        <div className="flex flex-col gap-6 text-xs md:text-sm uppercase tracking-[0.04em] leading-relaxed font-medium">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {toursRules.map((rule, idx) => (
              <div key={idx} className="p-4 border border-[var(--ink)]">
                <span className="font-bold text-[var(--coral)] mr-2">{rule.title}</span>
                {rule.body}
              </div>
            ))}
          </div>

                    {/* Redesigned Getaway Penalty Table */}
          <div className="border border-[var(--ink)] bg-[var(--paper)] overflow-hidden">
            <div className="p-4 md:p-5 bg-[var(--ink)] text-[var(--paper)] flex flex-wrap items-center justify-between gap-3">
              <div className="font-bold text-xs md:text-sm uppercase tracking-[0.14em]">
                {toursPenaltiesTitle}
              </div>
              <span className="px-2.5 py-1 bg-[var(--coral)] text-[var(--paper)] text-[10px] md:text-xs font-mono font-bold uppercase tracking-wider">
                Barème des Pénalités
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--ink)] bg-[var(--paper)]">
              {/* Left Column: Excursion rules & notice */}
              <div className="lg:col-span-5 p-5 md:p-6 flex flex-col justify-between gap-6 bg-[oklch(0.99_0.002_90)]">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[var(--paleblue)] border border-[var(--ink)] text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    <span>🏛️</span>
                    <span>Conditions Visites Guidées</span>
                  </div>
                  <p className="text-xs md:text-sm font-sans normal-case tracking-normal leading-relaxed text-[var(--ink)]/85">
                    Pour les visites guidées et échappées architecturales, les frais d'annulation s'appliquent selon le préavis reçu avant la date programmée.
                  </p>
                </div>

                <div className="p-4 border border-[var(--ink)] bg-[var(--paleblue)] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--coral)]">
                    <span>⚠️</span>
                    <span>Modalités d'Utilisation</span>
                  </div>
                  <p className="text-xs font-mono leading-relaxed text-[var(--ink)]/80">
                    {toursPenaltiesNotice}
                  </p>
                </div>
              </div>

              {/* Right Column: Balanced Scale Table */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="grid grid-cols-12 bg-[var(--paleblue)] border-b border-[var(--ink)] px-5 py-3 text-xs font-bold uppercase tracking-wider">
                  <span className="col-span-7 text-[var(--ink)]">Délai Avant le Départ</span>
                  <span className="col-span-5 text-right text-[var(--coral)]">Frais d'Annulation (% du Prix)</span>
                </div>
                <div className="divide-y divide-[var(--ink)] flex-1">
                  {toursPenalties.map((row, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 items-center px-5 py-3.5 text-xs md:text-sm hover:bg-[var(--paleblue)]/40 transition-colors"
                    >
                      <div className="col-span-7 font-bold uppercase tracking-wide flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[var(--coral)] shrink-0" />
                        <span className="text-[var(--ink)]">{row.period}</span>
                      </div>
                      <div className="col-span-5 text-right font-mono font-extrabold text-sm md:text-base text-[var(--coral)]">
                        {row.fee}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "legal" && (
        <div className="flex flex-col gap-6 text-xs md:text-sm uppercase tracking-[0.04em] leading-relaxed font-medium">
          {legalCards.map((card, idx) => (
            <div
              key={idx}
              className={`p-5 border border-[var(--ink)] ${
                idx === legalCards.length - 1 ? "bg-[var(--ink)] text-[var(--paper)]" : idx === 0 ? "bg-[var(--paleblue)]" : ""
              }`}
            >
              <h4 className={`font-bold text-sm uppercase mb-2 ${idx === 0 || idx === legalCards.length - 1 ? "text-[var(--coral)]" : ""}`}>
                {card.title}
              </h4>
              {card.body.split("\n\n").map((p, i) => (
                <p key={i} className={i > 0 ? "mt-3" : ""}>
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
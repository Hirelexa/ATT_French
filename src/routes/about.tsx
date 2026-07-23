import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { fetchStats } from "@/lib/api";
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

export const Route = createFileRoute("/about")({
  loader: async () => {
    try {
      return await fetchStats();
    } catch {
      return null;
    }
  },
  head: () => ({
    meta: [
      { title: "About Us — Artchitectours" },
      { name: "description", content: "A travel agency curated by architects. Our mission, reviews, and CSR." },
      { property: "og:title", content: "About Us — Artchitectours" },
      { property: "og:description", content: "A travel agency curated by architects." },
    ],
  }),
  component: AboutPage,
});

function CSRAccordionItem({
  open,
  onToggle,
  title,
  subtitle,
  image,
  imageAlt,
  imageAspect = "aspect-[4/3]",
  badge,
  badgeAlt,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageAspect?: string;
  badge?: string;
  badgeAlt?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-[var(--paleblue)] transition-colors"
      >
        <span>
          <span className="block text-lg md:text-2xl font-bold uppercase tracking-[0.05em]">{title}</span>
          <span className="block mt-1 text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">{subtitle}</span>
        </span>
        <span
          aria-hidden
          className={"text-3xl font-light leading-none shrink-0 transition-transform duration-300 ease-out " + (open ? "rotate-45" : "")}
        >
          +
        </span>
      </button>
      <div className={"grid transition-[grid-template-rows] duration-300 ease-out " + (open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="px-6 pb-6 flex flex-col gap-6">
            <div className={"relative w-full " + imageAspect + " overflow-hidden border border-[var(--ink)] group"}>
              <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {badge && (
                <div className="absolute bottom-3 right-3 w-20 h-20 bg-[var(--paper)] border border-[var(--ink)] p-1.5">
                  <img src={badge} alt={badgeAlt} className="w-full h-full object-contain" />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-3 text-sm normal-case tracking-normal leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  const stats = Route.useLoaderData();
  const [openCsr, setOpenCsr] = useState<{ unicef: boolean; co2: boolean }>({ unicef: true, co2: false });
  const toggleCsr = (id: "unicef" | "co2") => setOpenCsr((s) => ({ ...s, [id]: !s[id] }));

  const countriesVal = stats?.countries ? String(stats.countries) : "50";
  const clientsVal = stats?.personsPerYear ? stats.personsPerYear.toLocaleString("en-US") : "20,000";

  return (
    <PageFrame>
      <HeroLayout
        image={img}
        eyebrow="About us / Since 2005"
        title={<>Curated by<br/>Architects</>}
        intro="Trips, experiences, and places. All in one service."
      >
        <CTAButton href="#mission">Our Mission</CTAButton>
        <CTAButton href="#network">Global Network</CTAButton>
        <CTAButton href="#reviews">Reviews</CTAButton>
        <CTAButton href="#csr">CSR</CTAButton>
      </HeroLayout>

      <section id="mission" className="grid grid-cols-1 lg:grid-cols-2 border-b border-[var(--ink)]">
        <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--ink)] flex flex-col justify-between gap-10">
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase mb-3">01 / Mission</div>
            <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">Your travel & event partner around the world</h2>
          </div>
          <div className="border-t border-[var(--ink)] pt-4">
            <div className="text-4xl md:text-5xl font-bold leading-none">2005</div>
            <div className="mt-2 text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">Founded in Barcelona, still headquartered there today</div>
          </div>
        </div>
        <div className="p-6 md:p-10 text-sm uppercase tracking-[0.05em] leading-relaxed flex flex-col gap-4">
          <p>Artchitectours is the world's reference travel, tours and events agency related to architecture and urban planning worldwide. We began in 2005 doing guided visits with architects in Barcelona, and since then our vocation has been to expand ourselves, covering new countries and cities all over the world.</p>
          <p>Our team, formed by local collaborator architects around the world, works to spread architecture, urbanism and design through their passion and knowledge. Our headquarters are in Barcelona, where our architects' team designs and prepares your tailor-made journey or event.</p>
          <p>We work with architecture firms, colleges and universities, and tourism and event agencies worldwide — building thematic trips around architecture, art and design.</p>
        </div>
      </section>

      <section className="border-b border-[var(--ink)] py-6">
        <div className="px-6 md:px-10 text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] mb-4">
          Trusted by architecture schools, firms and institutions worldwide
        </div>
        <div className="marquee-viewport relative overflow-hidden">
          <div className="marquee-track items-center pl-4">
            {[
              "COAC · Catalonia", "CTAV · Valencia", "ETSAB Barcelona", "UPC", "UIC Barcelona",
              "Mackenzie University", "American Institute of Architects", "Mies van der Rohe Foundation",
              "Boscolo Travel Inside", "American Express",
              "COAC · Catalonia", "CTAV · Valencia", "ETSAB Barcelona", "UPC", "UIC Barcelona",
              "Mackenzie University", "American Institute of Architects", "Mies van der Rohe Foundation",
              "Boscolo Travel Inside", "American Express",
            ].map((c, i) => (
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
          { n: countriesVal, l: "Countries visited" },
          { n: clientsVal, l: "Clients per year" },
          { n: "2005", l: "Founded in Barcelona" },
        ].map((s, i) => (
          <div key={s.l} className={"p-6 md:p-10 " + (i < 2 ? "border-r border-[var(--ink)]" : "")}>
            <div className="text-4xl md:text-6xl font-bold tabular-nums leading-none">{s.n}</div>
            <div className="mt-3 text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">{s.l}</div>
          </div>
        ))}
      </section>

      <section id="network" className="border-b border-[var(--ink)]">
        <div className="p-6 md:p-10 pb-0 md:pb-0">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">02 / Global Network</div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-3xl">
            Local architects, everywhere you land
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 mt-8">
          {[
            { img: brasilia, c: "Brazil" },
            { img: marrakech, c: "Morocco" },
            { img: tokyo, c: "Japan" },
            { img: porto, c: "Portugal" },
          ].map((g) => (
            <div key={g.c} className="group relative aspect-square overflow-hidden border-t border-[var(--ink)] border-r even:border-r-0 md:border-r md:last:border-r-0">
              <img
                src={g.img}
                alt={g.c}
                loading="lazy"
                width={500}
                height={500}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
              <span className="absolute bottom-3 left-3 text-[var(--paper)] text-[11px] tracking-[0.22em] uppercase font-bold">
                {g.c}
              </span>
            </div>
          ))}
        </div>
        <div className="px-6 md:px-10 py-6 border-t border-[var(--ink)]">
          <div className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] mb-3">
            We also run dedicated local-language sites — each link below opens a separate Artchitectours website
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { l: "Spain", domain: "artchitectours.es", href: "https://artchitectours.es" },
              { l: "France", domain: "artchitectours.fr", href: "https://artchitectours.fr" },
              { l: "Catalonia", domain: "artchitectours.cat", href: "https://artchitectours.cat" },
              { l: "Brazil", domain: "artchitectours.com.br", href: "https://artchitectours.com.br" },
            ].map((r) => (
              <a
                key={r.l}
                href={r.href}
                target="_blank"
                rel="noreferrer"
                title={`Opens ${r.domain} in a new tab`}
                className="group inline-flex items-center gap-2 border border-[var(--ink)] px-3 py-2 text-[11px] tracking-[0.12em] uppercase font-bold hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
              >
                <span>{r.l}</span>
                <span className="normal-case tracking-normal font-normal text-[var(--muted-foreground)] group-hover:text-[var(--paper)]">
                  {r.domain}
                </span>
                <span aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="border-b border-[var(--ink)]">
        <div className="px-6 md:px-10 pt-6 md:pt-10 pb-6">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-6">03 / Reviews</div>
          <div className="border border-[var(--ink)] bg-[var(--paleblue)] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <span className="text-6xl md:text-7xl font-bold leading-none">5.0</span>
              <div>
                <div className="flex gap-0.5 text-[var(--coral)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-[11px] tracking-[0.22em] uppercase font-bold">17 reviews on TripAdvisor</div>
              </div>
            </div>
            <a
              href="https://www.tripadvisor.es/Attraction_Review-g187497-d3916526-Reviews-Artchitectours-Barcelona_Catalonia.html"
              target="_blank"
              rel="noreferrer"
              className="btn-coral btn-coral-hover shrink-0"
            >
              Read reviews on TripAdvisor <span aria-hidden>→</span>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[var(--ink)]">
          {[
            { q: "Voyage très bien organisé malgré le contexte. Le timing était respecté à la lettre. Première fois que nous faisions un voyage organisé et cela a été une découverte. Quel confort d'être guidé en permanence !", a: "Trip to Japan — March 2020" },
            { q: "Merci pour ce voyage agréable et bien organisé. Le Japon est un beau pays et notre groupe était très sympathique, ce qui a donné du piquant à notre voyage ! À refaire !", a: "Trip to Japan — March 2020" },
            { q: "Un enthousiasme des guides et une organisation du voyage sans reproche par le représentant de l'agence nous a invité à un joli voyage.", a: "Trip to Japan — March 2020" },
            { q: "Nous gardons le souvenir d'un très beau voyage culturel intelligemment organisé.", a: "Trip to Japan — March 2020" },
          ].map((r, i) => (
            <blockquote key={i} className="p-6 md:p-10 border-b md:border-b-0 border-[var(--ink)] [&:nth-child(-n+2)]:md:border-b [&:nth-child(odd)]:md:border-r flex flex-col justify-between gap-6">
              <p className="text-lg uppercase leading-tight tracking-[0.02em]">"{r.q}"</p>
              <footer className="text-[11px] tracking-[0.22em] uppercase">{r.a}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="csr" className="p-6 md:p-10 flex flex-col gap-6">
        <div className="text-[11px] tracking-[0.22em] uppercase">04 / CSR</div>
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-4xl">
          Corporate Social Responsibility
        </h2>
        <p className="text-sm uppercase tracking-[0.05em] leading-relaxed max-w-3xl">
          At Artchitectours, we recognize the profound impact of travel and architecture on local communities and the environment. Our commitment to CSR reflects our dedication to ethical and sustainable practices.
        </p>

        <div className="border border-[var(--ink)] divide-y divide-[var(--ink)] max-w-4xl">
          <CSRAccordionItem
            open={openCsr.unicef}
            onToggle={() => toggleCsr("unicef")}
            title="UNICEF · Pymes Amigas"
            subtitle="Partner since 2021"
            image={unicefImg}
            imageAlt="UNICEF field program with children"
            imageAspect="aspect-[21/9]"
            badge={unicefSeal}
            badgeAlt="Formamos parte de Pymes Amigas — UNICEF, 2025"
          >
            <p>
              Since 2021, Artchitectours has been part of UNICEF's <strong>Pymes Amigas</strong> program — an initiative designed for small and medium-sized enterprises, professional associations and other private-sector groups committed to childhood and sustainable development. We contribute an annual donation to UNICEF Spain's <strong>"Multiplica por la Infancia"</strong> scheme, which pools many small collaborations to multiply their impact.
            </p>
            <p>
              Multiplica entities donate to <strong>Escuelas para África</strong> (Schools for Africa), an initiative founded in 2004 with the Nelson Mandela Foundation and the Peter Krämer Foundation to build child-friendly schools — safe spaces that pair education with access to water, healthcare, food and sanitation.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-1 border-t border-[var(--ink)] pt-4">
              <div>
                <div className="text-3xl font-bold leading-none">28.5M</div>
                <div className="mt-1 text-[10px] tracking-[0.15em] uppercase text-[var(--muted-foreground)]">Children reached since 2005</div>
              </div>
              <div>
                <div className="text-3xl font-bold leading-none">13</div>
                <div className="mt-1 text-[10px] tracking-[0.15em] uppercase text-[var(--muted-foreground)]">African countries, with a focus on children with disabilities</div>
              </div>
            </div>

            <div className="border-t border-[var(--ink)] pt-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="group aspect-[4/3] overflow-hidden border border-[var(--ink)]">
                  <img src={unicefHandshake} alt="Artchitectours and UNICEF Spain sealing the Pymes Amigas partnership" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="group aspect-[4/3] overflow-hidden border border-[var(--ink)]">
                  <img src={unicefSigning} alt="Signing the UNICEF Pymes Amigas agreement" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
              </div>
              <p className="mt-2 text-[11px] italic text-[var(--muted-foreground)]">
                The CEO of Artchitectours, Mr. Jordi Puig, with the Member of the Board of Trustees of UNICEF Spanish Committee, Mrs. Anna Folch.
              </p>
            </div>
          </CSRAccordionItem>

          <CSRAccordionItem
            open={openCsr.co2}
            onToggle={() => toggleCsr("co2")}
            title="CO₂ Footprint"
            subtitle="Carbon offsetting"
            image={co2Img}
            imageAlt="Forest conservation area"
            imageAspect="aspect-[21/9]"
            badge={co2Badge}
            badgeAlt="CO2 — committed to the environment"
          >
            <p>
              Our commitment to the environment is a priority that guides all our actions. Through our <strong>partnership with Sustainable Travel International</strong> (STI) — an organization that has connected travelers and businesses with verified carbon-offset projects since 2002 — we offset <strong>100% of the CO₂ emissions</strong> generated by our trips, investing in audited international projects that protect vulnerable ecosystems and promote renewable energy.
            </p>

            <div className="border border-[var(--ink)] overflow-x-auto">
              <table className="w-full text-xs sm:text-sm min-w-[420px]">
                <thead>
                  <tr className="bg-[var(--ink)] text-[var(--paper)] uppercase text-[10px] tracking-[0.1em]">
                    <th className="text-left font-bold px-3 py-2">Trip</th>
                    <th className="text-left font-bold px-3 py-2">Days</th>
                    <th className="text-right font-bold px-3 py-2">CO₂ offset</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Finland · Alvar Aalto", "8", "15.625 t"],
                    ["Barcelona · Legacy Architecture", "7", "26.25 t"],
                    ["Japan", "15", "580 t"],
                  ].map(([trip, days, offset]) => (
                    <tr key={trip} className="border-t border-[var(--ink)] hover:bg-[var(--paleblue)] transition-colors">
                      <td className="px-3 py-2">{trip}</td>
                      <td className="px-3 py-2">{days}</td>
                      <td className="px-3 py-2 text-right font-bold text-[var(--coral)]">{offset}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Beyond offsetting, we choose hotels, restaurants and transport providers with responsible practices, favor walkable itineraries and paperless documentation, and build in visits to buildings certified <strong>LEED</strong> or <strong>BREEAM</strong> — exploring green architecture and urban regeneration first-hand in cities like Copenhagen, Vienna and Medellín.
            </p>

            <div className="border-t border-[var(--ink)] pt-4">
              <div className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)] mb-3">Projects we help support</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {[
                  { src: copenhagen, alt: "Green architecture in Copenhagen", label: "Copenhagen" },
                  { src: partnerAmazon, alt: "Amazon river community conservation", label: "Amazon" },
                  { src: partnerWind, alt: "Wind farm renewable energy", label: "Wind farm" },
                  { src: partnerMacaws, alt: "Macaw habitat conservation", label: "Macaws" },
                  { src: partnerCoffee, alt: "Sustainable coffee growing", label: "Coffee" },
                  { src: partnerGorilla, alt: "Gorilla habitat conservation", label: "Gorillas" },
                  { src: partnerLake, alt: "Lakeside habitat conservation", label: "Wetlands" },
                ].map((p) => (
                  <div key={p.alt} className="group relative aspect-square overflow-hidden border border-[var(--ink)]">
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
          </CSRAccordionItem>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 max-w-4xl">
          {[
            { t: "Sustainable travel", body: "We prioritize eco-friendly travel options and support local businesses to minimize our carbon footprint." },
            { t: "Community connection", body: "Our tours are designed to respect local cultures and foster genuine engagement with the communities we visit." },
            { t: "Education & awareness", body: "We raise awareness about architectural conservation and sustainable design through our travel programs." },
            { t: "Local partnerships", body: "A portion of our profits is allocated to local organizations focused on conservation, education and community development." },
            { t: "Employee development", body: "We invest in training our own team, so socially responsible practice runs through every trip we design." },
          ].map((c) => (
            <div key={c.t} className="border-t border-[var(--ink)] pt-3">
              <div className="text-sm font-bold uppercase tracking-[0.05em]">{c.t}</div>
              <p className="mt-1 text-sm normal-case tracking-normal leading-relaxed text-[var(--muted-foreground)]">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/trip-mexico.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";

export const Route = createFileRoute("/about")({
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

function AboutPage() {
  return (
    <PageFrame>
      <HeroLayout image={img} eyebrow="About us / Since 2010" title={<>Curated by<br/>Architects</>}>
        <CTAButton href="#mission">Our Mission</CTAButton>
        <CTAButton href="#reviews">Reviews</CTAButton>
        <CTAButton href="#csr">CSR</CTAButton>
      </HeroLayout>

      <section id="mission" className="grid grid-cols-1 lg:grid-cols-2 border-b border-[var(--ink)]">
        <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--ink)]">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">01 / Mission</div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">Your travel & event partner around the world</h2>
        </div>
        <div className="p-6 md:p-10 text-sm uppercase tracking-[0.05em] leading-relaxed flex flex-col gap-4">
          <p>Artchitectours is the world's reference travel, tours and events agency related to architecture and urban planning worldwide. We began in 2005 doing guided visits with architects in Barcelona, and since then our vocation has been to expand ourselves, covering new countries and cities all over the world.</p>
          <p>Our team, formed by local collaborator architects around the world, works to spread architecture, urbanism and design through their passion and knowledge. Our headquarters are in Barcelona, where our architects' team designs and prepares your tailor-made journey or event.</p>
        </div>
      </section>

      <section id="reviews" className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--ink)]">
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
      </section>

      <section id="csr" className="p-6 md:p-10 flex flex-col gap-6">
        <div className="text-[11px] tracking-[0.22em] uppercase">03 / CSR</div>
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-4xl">
          Corporate Social Responsibility
        </h2>
        <p className="text-sm uppercase tracking-[0.05em] leading-relaxed max-w-3xl">
          At Artchitectours, we recognize the profound impact of travel and architecture on local communities and the environment. Our commitment to CSR reflects our dedication to ethical and sustainable practices.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 max-w-4xl">
          {[
            { t: "Sustainable travel", body: "We prioritize eco-friendly travel options and support local businesses to minimize our carbon footprint." },
            { t: "Cultural sensitivity", body: "Our tours are designed to respect local cultures and promote understanding of each destination's heritage." },
            { t: "Education & awareness", body: "We raise awareness about architectural conservation and sustainable design through our travel programs." },
            { t: "Support for local initiatives", body: "A portion of our profits is allocated to partnerships focused on conservation and cultural preservation." },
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
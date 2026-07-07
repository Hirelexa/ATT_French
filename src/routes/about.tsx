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
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">Travel with those who share your passion</h2>
        </div>
        <div className="p-6 md:p-10 text-sm uppercase tracking-[0.05em] leading-relaxed">
          Artchitectours is a travel agency built by architects, for people who see the world through lines, shapes and spaces. We design exclusive itineraries with technical access to the world's architectural masterpieces.
        </div>
      </section>

      <section id="reviews" className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--ink)]">
        {[
          { q: "The most meaningful trip I've taken as an architect.", a: "M. Ortega — Barcelona" },
          { q: "Technical access no other agency delivers.",           a: "K. Tanaka — Tokyo"     },
          { q: "Rigor, taste, and generosity in every detail.",         a: "P. Lima — São Paulo"  },
        ].map((r) => (
          <blockquote key={r.a} className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-[var(--ink)] last:border-r-0 flex flex-col justify-between gap-6">
            <p className="text-xl uppercase leading-tight tracking-[0.02em]">"{r.q}"</p>
            <footer className="text-[11px] tracking-[0.22em] uppercase">{r.a}</footer>
          </blockquote>
        ))}
      </section>

      <section id="csr" className="p-6 md:p-10">
        <div className="text-[11px] tracking-[0.22em] uppercase mb-3">03 / CSR</div>
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95] max-w-4xl">
          We travel responsibly. We source locally. We give back.
        </h2>
      </section>
    </PageFrame>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/trip-copenhagen.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Artchitectours" },
      { name: "description", content: "Get in touch with Artchitectours. Newsletter, passport, social media." },
      { property: "og:title", content: "Contact — Artchitectours" },
      { property: "og:description", content: "Get in touch with Artchitectours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageFrame>
      <HeroLayout image={img} eyebrow="Contact" title={<>Say hello.<br/>Start planning.</>}>
        <CTAButton href="#form">Get in Touch</CTAButton>
        <CTAButton href="#social">Social Media</CTAButton>
        <CTAButton href="#passport">Artchitectours Passport</CTAButton>
        <CTAButton href="#newsletter">Subscribe Newsletter</CTAButton>
      </HeroLayout>

      <section id="form" className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] border-b border-[var(--ink)]">
        <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--ink)]">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">Get in touch</div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]">Tell us about your trip</h2>
          <div className="mt-8 grid gap-3 text-[11px] tracking-[0.22em] uppercase">
            <div>Email · info@artchitectours.com</div>
            <div>Spain · +34 935 196 690</div>
            <div>U.S. · +1 646 741 2375</div>
            <div>U.K. · +44 203 318 2153</div>
            <div>France · +33 184 886 993</div>
            <div>Headquarters · Barcelona · ES</div>
            <div>Mon–Fri · 9:30am–6pm CET</div>
          </div>
        </div>

        <form className="p-6 md:p-10 grid gap-4" onSubmit={(e) => e.preventDefault()}>
          {[
            { label: "Name",  type: "text",  name: "name"  },
            { label: "Email", type: "email", name: "email" },
            { label: "Destination of interest", type: "text", name: "destination" },
          ].map((f) => (
            <label key={f.name} className="grid gap-2">
              <span className="text-[11px] tracking-[0.22em] uppercase">{f.label}</span>
              <input type={f.type} name={f.name} className="border border-[var(--ink)] bg-[var(--paper)] px-3 py-3 text-sm uppercase tracking-[0.05em] focus:outline-none focus:bg-[var(--paleblue)]"/>
            </label>
          ))}
          <label className="grid gap-2">
            <span className="text-[11px] tracking-[0.22em] uppercase">Message</span>
            <textarea rows={5} name="message" className="border border-[var(--ink)] bg-[var(--paper)] px-3 py-3 text-sm uppercase tracking-[0.05em] focus:outline-none focus:bg-[var(--paleblue)]"/>
          </label>
          <CTAButton>Send Enquiry</CTAButton>
        </form>
      </section>

      <section id="social" className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--ink)]">
        {[
          { label: "Facebook", href: "https://www.facebook.com/artchitectourstravel" },
          { label: "X / Twitter", href: "https://twitter.com/artchitectourstravel" },
          { label: "Youtube", href: "https://www.youtube.com/user/artchitectoursEsp" },
        ].map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="p-6 md:p-10 border-r border-[var(--ink)] last:border-r-0 text-sm md:text-lg uppercase tracking-[0.12em] font-bold hover:bg-[var(--paleblue)] transition-colors">
            {s.label} →
          </a>
        ))}
      </section>

      <section id="passport" className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--ink)]">
        <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-[var(--ink)]">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">Artchitectours Passport</div>
          <h2 className="text-3xl md:text-4xl font-bold uppercase leading-[0.95]">Loyalty for lifelong travelers</h2>
          <p className="mt-4 text-sm uppercase tracking-[0.05em] leading-relaxed">
            Members unlock priority booking, private previews and companion perks across every departure.
          </p>
        </div>
        <div id="newsletter" className="p-6 md:p-10">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">Newsletter</div>
          <h2 className="text-3xl md:text-4xl font-bold uppercase leading-[0.95]">One monthly dispatch</h2>
          <form className="mt-6 grid grid-cols-[1fr_auto] gap-0" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="YOUR EMAIL" className="border border-[var(--ink)] bg-[var(--paper)] px-3 py-3 text-sm uppercase tracking-[0.12em]"/>
            <button className="btn-coral btn-coral-hover">Subscribe</button>
          </form>
        </div>
      </section>
    </PageFrame>
  );
}
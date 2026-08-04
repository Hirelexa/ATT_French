import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Star, MapPin } from "lucide-react";
import img from "@/assets/trip-copenhagen.jpg";
import brasilia from "@/assets/trip-brasilia.jpg";
import passportCover from "@/assets/contact-passport.jpg";
import newsletterCover from "@/assets/contact-newsletter.jpg";
import { PageFrame } from "@/components/site/PageFrame";
import { HeroLayout } from "@/components/site/HeroLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { createInquiry, subscribeNewsletter } from "@/lib/api";

const fieldLabelClass = "text-xs tracking-[0.22em] uppercase";
const fieldClass =
  "border border-[var(--ink)] bg-[var(--paper)] px-4 py-3.5 text-[15px] uppercase tracking-[0.05em] focus:outline-none focus:bg-[var(--paleblue)]";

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
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);

  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterSent, setNewsletterSent] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleHashChange = () => {
        if (window.location.hash === "#newsletter") {
          setIsNewsletterOpen(true);
        }
      };
      // Check on initial load
      handleHashChange();
      // Listen to changes
      window.addEventListener("hashchange", handleHashChange);
      return () => window.removeEventListener("hashchange", handleHashChange);
    }
  }, []);

  async function handleInquirySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setInquiryError(null);
    setInquirySubmitting(true);
    const form = new FormData(formEl);
    try {
      await createInquiry({
        firstName: String(form.get("firstName") ?? ""),
        lastName: String(form.get("lastName") ?? ""),
        email: String(form.get("email") ?? ""),
        phone: String(form.get("phone") ?? ""),
        destination: String(form.get("destination") ?? "") || undefined,
        groupSize: form.get("groupSize") ? Number(form.get("groupSize")) : undefined,
        inquiryType: String(form.get("inquiryType") ?? ""),
        message: String(form.get("message") ?? ""),
        language: String(form.get("language") ?? "English"),
        subscribeNewsletter: form.get("subscribeNewsletter") === "on",
      });
      setInquirySent(true);
      formEl.reset();
    } catch (err) {
      setInquiryError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setInquirySubmitting(false);
    }
  }

  async function handleNewsletterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setNewsletterError(null);
    setNewsletterSubmitting(true);
    const form = new FormData(formEl);
    try {
      await subscribeNewsletter({
        email: String(form.get("email") ?? ""),
        firstName: String(form.get("firstName") ?? ""),
        lastName: String(form.get("lastName") ?? ""),
        phone: String(form.get("phone") ?? "") || undefined,
        destination: String(form.get("destination") ?? ""),
        groupSize: Number(form.get("groupSize") ?? "1"),
        inquiryType: String(form.get("inquiryType") ?? "Newsletter Subscription"),
        message: String(form.get("message") ?? ""),
        subscribeNewsletter: form.get("subscribeNewsletter") === "true",
        language: String(form.get("language") ?? "English"),
      });
      setNewsletterSent(true);
      formEl.reset();
    } catch (err) {
      setNewsletterError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setNewsletterSubmitting(false);
    }
  }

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
          <p className="mt-4 text-sm leading-relaxed max-w-sm">
            Do you want to receive information about one of our services or destinations? Contact us!
          </p>
          <div className="mt-8 grid gap-3 text-sm md:text-[15px] tracking-[0.15em] uppercase">
            <div>Email · info@artchitectours.com</div>
            <div>Skype · Artchitectourstravel</div>
            <div>Spain · +34 935 196 690</div>
            <div>U.S. · +1 646 741 2375</div>
            <div>U.K. · +44 203 318 2153</div>
            <div>France · +33 184 886 993</div>
            <div>Mexico · +52 554 161 4970</div>
            <div>Brazil · +55 113 958 8474</div>
            <div>Headquarters · Barcelona · ES</div>
            <div>Mon–Fri · 9:30am–6pm CET</div>
            <div className="normal-case tracking-normal text-[var(--muted-foreground)]">Response within 24/48 hours, Mon–Fri.</div>
          </div>
        </div>

        <form className="p-6 md:p-10 grid gap-4" onSubmit={handleInquirySubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "First name", type: "text", name: "firstName" },
              { label: "Last name", type: "text", name: "lastName" },
              { label: "Email", type: "email", name: "email" },
              { label: "Phone", type: "tel", name: "phone" },
              { label: "Destination", type: "text", name: "destination" },
              { label: "Group size", type: "number", name: "groupSize" },
            ].map((f) => (
              <label key={f.name} className="grid gap-2">
                <span className={fieldLabelClass}>{f.label}</span>
                <input type={f.type} name={f.name} className={fieldClass}/>
              </label>
            ))}
          </div>

          <label className="grid gap-2">
            <span className={fieldLabelClass}>Inquiry type</span>
            <select name="inquiryType" defaultValue="" className={fieldClass}>
              <option value="" disabled>Select an option</option>
              {["Tours", "Conferences", "Trips", "Events", "Presentations / Workshops", "Collaboration", "Other"].map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className={fieldLabelClass}>Message</span>
            <textarea rows={5} name="message" className={fieldClass}/>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <label className="grid gap-2">
              <span className={fieldLabelClass}>Language</span>
              <select name="language" defaultValue="English" className={fieldClass}>
                {["English", "French", "Spanish", "Portuguese"].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-xs tracking-[0.22em] uppercase pb-3">
              <input type="checkbox" name="subscribeNewsletter" className="h-5 w-5 accent-[var(--coral)]" />
              Subscribe to newsletter
            </label>
          </div>

          {inquiryError && (
            <div className="text-sm text-red-600 border border-red-600 px-3 py-2">{inquiryError}</div>
          )}
          {inquirySent && (
            <div className="text-sm text-[var(--coral)] border border-[var(--coral)] px-3 py-2 uppercase tracking-[0.1em]">
              Thanks — we've received your enquiry.
            </div>
          )}

          <CTAButton disabled={inquirySubmitting}>
            {inquirySubmitting ? "Sending..." : "Send Enquiry"}
          </CTAButton>
        </form>
      </section>

      <section id="social" className="border-b border-[var(--ink)]">
        <div className="px-6 md:px-10 pt-8 pb-2">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">Follow along</div>
          <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95]">Find us everywhere</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 border-t border-[var(--ink)] mt-6">
          {[
            { label: "Facebook", Icon: Facebook, href: "https://www.facebook.com/artchitectourstravel" },
            { label: "Google Reviews", Icon: MapPin, href: "https://www.google.com/maps/search/?api=1&query=Artchitectours" },
            { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/artchitectours/" },
            { label: "Youtube", Icon: Youtube, href: "https://www.youtube.com/user/artchitectoursEsp" },
            { label: "Email", Icon: Mail, href: "mailto:info@artchitectours.com" },
            { label: "TripAdvisor", Icon: Star, href: "https://www.tripadvisor.es/Attraction_Review-g187497-d3916526-Reviews-Artchitectours-Barcelona_Catalonia.html" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center justify-center gap-3 p-6 md:p-8 border-[var(--ink)] border-r border-b sm:border-b-0 [&:nth-child(3n)]:border-r-0 sm:[&:nth-child(3n)]:border-r sm:last:border-r-0 hover:bg-[var(--ink)] transition-colors"
            >
              <s.Icon className="w-6 h-6 md:w-7 md:h-7 text-[var(--ink)] group-hover:text-[var(--paper)] transition-colors" strokeWidth={1.75} />
              <span className="text-[10px] tracking-[0.18em] uppercase font-bold text-[var(--ink)] group-hover:text-[var(--paper)] transition-colors">
                {s.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="worldwide" className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] border-b border-[var(--ink)]">
        <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--ink)] group">
          <img
            src={brasilia}
            alt="Artchitectours Brazil"
            loading="lazy"
            width={800}
            height={600}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
          <span className="absolute bottom-4 left-4 text-[var(--paper)] text-[11px] tracking-[0.22em] uppercase font-bold">
            Also on the ground in Brazil
          </span>
        </div>
        <div className="p-6 md:p-10">
          <div className="text-[11px] tracking-[0.22em] uppercase mb-3">Worldwide</div>
          <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] mb-6">Local sites, everywhere we go</h2>
          <div className="grid gap-0 divide-y divide-[var(--ink)] border-t border-[var(--ink)]">
            {[
              { label: "Spain", href: "https://viajesarquitectura.com" },
              { label: "France", href: "https://voyagesarchitecture.fr" },
              { label: "Catalonia", href: "https://artchitectours.cat" },
              { label: "Brazil", href: "https://artchitectours.com.br" },
            ].map((r) => (
              <a
                key={r.label}
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-3 text-sm uppercase tracking-[0.12em] font-bold hover:text-[var(--coral)] transition-colors"
              >
                <span>{r.label}</span>
                <span aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="passport" className="border-b border-[var(--ink)]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-video lg:aspect-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--ink)] group">
            <img
              src={passportCover}
              alt="Passport Artchitectours — for architecture trips and tours"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <div className="p-6 md:p-10">
            <div className="text-[11px] tracking-[0.22em] uppercase mb-3">Loyalty Program</div>
            <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] mb-4">Artchitectours Passport</h2>
            <p className="text-sm leading-relaxed max-w-xl">
              Artchitectours wants to reward your loyalty — thank you for trusting us. Every trip or guided tour booked earns you a <strong>visa</strong> in your digital passport (delivered as a PDF); collect them to unlock better discounts on what comes next.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
              <div>
                <div className="text-[11px] tracking-[0.22em] uppercase font-bold border-b border-[var(--ink)] pb-2 mb-2">Full trips &amp; tours</div>
                <ul>
                  {[
                    ["From 2 trips", "5% off"],
                    ["From 3–4 trips", "10% off"],
                    ["From 5–6 trips", "15% off"],
                    ["From 7–8 trips", "20% off"],
                  ].map(([tier, discount]) => (
                    <li key={tier} className="flex items-center justify-between py-2 border-b border-dashed border-[var(--ink)]/30 hover:bg-[var(--paleblue)] transition-colors px-1">
                      <span className="text-sm">{tier}</span>
                      <span className="text-sm font-bold text-[var(--coral)]">{discount}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-[11px] tracking-[0.22em] uppercase font-bold border-b border-[var(--ink)] pb-2 mb-2">Guided visits (4h / 8h)</div>
                <ul>
                  {[
                    ["From 2 visits", "10% off"],
                    ["From 3–4 visits", "20% off"],
                    ["From 5–6 visits", "25% off"],
                    ["From 7–8 visits", "Free tour"],
                  ].map(([tier, discount]) => (
                    <li key={tier} className="flex items-center justify-between py-2 border-b border-dashed border-[var(--ink)]/30 hover:bg-[var(--paleblue)] transition-colors px-1">
                      <span className="text-sm">{tier}</span>
                      <span className="text-sm font-bold text-[var(--coral)]">{discount}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 text-[10px] tracking-[0.1em] uppercase text-[var(--muted-foreground)] max-w-xl">
              Your passport is updated and emailed to you after every trip or tour booked. Cannot be combined with other promotions.
            </p>
          </div>
        </div>
      </section>

      <section id="newsletter" className="border-b border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]">
        <button
          onClick={() => setIsNewsletterOpen(!isNewsletterOpen)}
          className="w-full px-6 md:px-10 py-6 flex items-center justify-between text-left focus:outline-none hover:bg-[var(--ink)]/5 transition-colors"
        >
          <div className="flex flex-col">
            <span className="uppercase text-[10px] tracking-[0.22em] text-[var(--muted-foreground)] mb-1">
              Keep Updated
            </span>
            <span className="uppercase font-bold text-lg md:text-xl tracking-[0.05em]">
              • Newsletter Subscription
            </span>
          </div>
          <span
            className={`text-sm transition-transform duration-300 ${isNewsletterOpen ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </button>

        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${isNewsletterOpen ? "max-h-[1400px] border-t border-[var(--ink)] p-6 md:p-10 bg-[var(--ink)]/5" : "max-h-0"}`}
        >
          <div className="max-w-xl mx-auto">
            <p className="text-xs md:text-sm text-center mb-8 tracking-[0.05em] uppercase text-[var(--muted-foreground)]">
              Subscribe to our Newsletter to receive our last news and updates
            </p>

            {newsletterSent ? (
              <div className="text-center p-6 border border-[var(--ink)] bg-[var(--paper)]">
                <span className="text-4xl mb-3 block">✉️</span>
                <h3 className="text-lg font-bold uppercase tracking-[0.1em]">Welcome Aboard</h3>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  Subscribed successfully! You will receive updates and special departure alerts shortly.
                </p>
              </div>
            ) : (
              <form className="grid gap-4" onSubmit={handleNewsletterSubmit}>
                {newsletterError && (
                  <div className="text-sm text-red-600 border border-red-600 px-3 py-2">{newsletterError}</div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="grid gap-2">
                    <span className={fieldLabelClass}>First name *</span>
                    <input required type="text" name="firstName" className={fieldClass} disabled={newsletterSubmitting} />
                  </label>
                  <label className="grid gap-2">
                    <span className={fieldLabelClass}>Last name *</span>
                    <input required type="text" name="lastName" className={fieldClass} disabled={newsletterSubmitting} />
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className={fieldLabelClass}>Email *</span>
                  <input required type="email" name="email" className={fieldClass} disabled={newsletterSubmitting} />
                </label>

                <label className="grid gap-2">
                  <span className={fieldLabelClass}>Phone</span>
                  <input type="tel" name="phone" className={fieldClass} disabled={newsletterSubmitting} />
                </label>

                <label className="grid gap-2">
                  <span className={fieldLabelClass}>Destination *</span>
                  <input required type="text" name="destination" placeholder="e.g. Barcelona, Copenhagen, Tokyo" className={fieldClass} disabled={newsletterSubmitting} />
                </label>

                <label className="grid gap-2">
                  <span className={fieldLabelClass}>Group size *</span>
                  <input required type="number" name="groupSize" min={1} defaultValue={1} className={fieldClass} disabled={newsletterSubmitting} />
                </label>

                <label className="grid gap-2">
                  <span className={fieldLabelClass}>Inquiry type *</span>
                  <select required name="inquiryType" defaultValue="Newsletter Subscription" className={fieldClass} disabled={newsletterSubmitting}>
                    <option value="Newsletter Subscription">Newsletter Subscription</option>
                    <option value="Tour Package">Tour Package</option>
                    <option value="Tailor Made Tour">Tailor Made Tour</option>
                    <option value="Architecture Workshop">Architecture Workshop</option>
                    <option value="Architecture Talk">Architecture Talk</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className={fieldLabelClass}>Message</span>
                  <textarea rows={4} name="message" className={fieldClass} disabled={newsletterSubmitting} />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                  <label className="grid gap-2">
                    <span className={fieldLabelClass}>Subscribe to newsletter *</span>
                    <select required name="subscribeNewsletter" defaultValue="true" className={fieldClass} disabled={newsletterSubmitting}>
                      <option value="true">Yes, subscribe me</option>
                      <option value="false">No</option>
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className={fieldLabelClass}>Preferred language *</span>
                    <select required name="language" defaultValue="English" className={fieldClass} disabled={newsletterSubmitting}>
                      <option value="English">English</option>
                      <option value="Spanish">Spanish</option>
                      <option value="French">French</option>
                      <option value="Portuguese">Portuguese</option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={newsletterSubmitting}
                  className="mt-4 w-full btn-coral btn-coral-hover py-3.5 text-xs font-bold uppercase tracking-[0.22em] disabled:opacity-60 text-white bg-[var(--coral)] transition-colors hover:opacity-90"
                >
                  {newsletterSubmitting ? "Sending..." : "Subscribe"}
                </button>
              </form>
            )}

            <p className="mt-6 text-[10px] tracking-[0.1em] uppercase text-[var(--muted-foreground)] text-center">
              Not combinable with other offers. Subscription must remain valid until the end of your trip.
            </p>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
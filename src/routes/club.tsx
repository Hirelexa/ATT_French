import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Building2,
  Users,
  Compass,
  CalendarDays,
  Stamp,
} from "lucide-react";
import { PageFrame } from "@/components/site/PageFrame";
import { buildHead } from "@/lib/seo";
import { fetchCmsPage, getCmsSection, createInquiry } from "@/lib/api";
import { siteIcon, isIconImage } from "@/lib/siteIcons";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/club")({
  loader: async () => {
    const cmsPage = await fetchCmsPage("club").catch(() => null);
    return { cmsPage };
  },
  head: () =>
    buildHead({
      title: "Architecture Trips Club",
      description:
        "An exclusive private collective for architects, design aficionados, and passionate cultural travellers: curated private architectural tours and architect-led salons.",
      path: "/club",
    }),
  component: ClubPage,
});

const DEFAULT_PRIVILEGES_EN = [
  {
    tag: "01",
    title: "Private Curated Access",
    desc: "Step beyond public facades into private modernist residences, master archives, and working architecture studios normally closed to the public.",
    icon: Building2,
    customImage: null,
  },
  {
    tag: "02",
    title: "Architect-Led Salons",
    desc: "Intimate dinners, keynote conversations, and private vernissages hosted by leading architects, historians, and urbanists in each host city.",
    icon: Users,
    customImage: null,
  },
  {
    tag: "03",
    title: "Priority Booking & Bespoke Advisory",
    desc: "Guaranteed access and first-call status on strictly limited departures (max 12-16 participants), plus tailored travel advisory for your private trips.",
    icon: Compass,
    customImage: null,
  },
  {
    tag: "04",
    // Client 27/10 #3: no accreditation / exclusive-access promise (proposed text).
    title: "Biennales & architecture events",
    desc: "Trips built around the major architecture biennials and events — such as the Oslo Architecture Triennale, the Venice Biennale and Milan Design Week — with architect-led visits of the exhibitions and the city.",
    icon: CalendarDays,
    customImage: null,
  },
];

function resolvePrivilegeIcon(iconName?: string | null, fallbackIdx = 0) {
  const fallbackList = [Building2, Users, Compass, CalendarDays];
  return siteIcon(iconName) ?? fallbackList[fallbackIdx % fallbackList.length];
}

function ClubPage() {
  const cmsPage = Route.useLoaderData().cmsPage ?? undefined;
  const hero = getCmsSection(cmsPage, "hero");
  const heroCta = getCmsSection(cmsPage, "hero_cta");
  const privilegesSec = getCmsSection(cmsPage, "privileges");
  const passportSec = getCmsSection(cmsPage, "passport_benefit");
  const ctaSec = getCmsSection(cmsPage, "membership_cta");
  const formSec = getCmsSection(cmsPage, "membership_form");

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    profession: "architect",
    city: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitting(true);
    try {
      const nameParts = formData.name.trim().split(/\s+/);
      const firstName = nameParts[0] || formData.name;
      const lastName = nameParts.slice(1).join(" ") || "Applicant";
      await createInquiry({
        firstName,
        lastName,
        email: formData.email,
        phone: "",
        destination: "Club Membership",
        inquiryType: "Club Membership Application",
        // Form fields 01/12: each answer in its own trip.inquiries column
        // (profession, city, interests) — they used to be dropped.
        message: `Affiliation/Profession: ${formData.profession}\nCity/Country: ${formData.city}\nInterests: ${formData.notes}`,
        profession: formData.profession || undefined,
        city: formData.city.trim() || undefined,
        interests: formData.notes.trim() || undefined,
        language: "English",
      }).catch((err) => console.warn("Club inquiry error:", err));
      setFormSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const heroTitle = hero?.title?.trim() || "Architecture Trips CLUB";
  const heroSubtitle =
    hero?.subtitle?.trim() ||
    hero?.body?.trim() ||
    "An exclusive private collective connecting architects, urbanists, and discerning cultural travellers with access to private masterpieces worldwide.";
  const heroEyebrow =
    (hero?.body && hero?.subtitle ? hero.body.trim() : null) || "Private Members Collective";
  const heroImage =
    hero?.imageUrl?.trim() ||
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80";

  const heroPrimaryText = heroCta?.title?.trim() || "Apply for Membership";
  const heroPrimaryLink = heroCta?.subtitle?.trim() || "#join";
  const heroSecondaryText = heroCta?.body?.trim() || "Member Privileges";
  const heroSecondaryLink = heroCta?.imageUrl?.trim() || "#privileges";

  const privilegesSubtitle = privilegesSec?.subtitle?.trim() || "Privileges & Benefits";
  const privilegesTitle = privilegesSec?.title?.trim() || "Why Join the Club";
  const privilegesBody =
    privilegesSec?.body?.trim() ||
    "Designed for architects, designers, collectors, and travellers who view cities not as tourist itineraries, but as living masterworks of human genius.";

  const privilegeCards =
    privilegesSec?.items && privilegesSec.items.length > 0
      ? privilegesSec.items.map((item, idx) => ({
          tag: item.subtitle?.trim() || `0${idx + 1}`,
          title: item.title?.trim() || `Privilege 0${idx + 1}`,
          desc: item.body?.trim() || "",
          icon: resolvePrivilegeIcon(item.imageUrl, idx),
          customImage: isIconImage(item.imageUrl) ? item.imageUrl : null,
        }))
      : DEFAULT_PRIVILEGES_EN;

  // Client 27/10 #4: the Passport as a club benefit (Admin → Content → Club → Passport benefit card).
  const passportCard = {
    tag: passportSec?.subtitle?.trim() || `0${privilegeCards.length + 1}`,
    title: passportSec?.title?.trim() || t("club.passportTitle"),
    desc: passportSec?.body?.trim() || t("club.passportText"),
    icon: siteIcon(passportSec?.imageUrl) ?? Stamp,
    customImage: isIconImage(passportSec?.imageUrl) ? passportSec?.imageUrl : null,
    link: "/contact#passport",
  };

  const ctaSubtitle = ctaSec?.subtitle?.trim() || "Membership by Application";
  const ctaTitle = ctaSec?.title?.trim() || "Request Club Membership";
  const ctaBody =
    ctaSec?.body?.trim() ||
    "Membership in the Architecture Trips CLUB is curated to ensure intimate, high-calibre departures and genuine peer camaraderie. Applications are reviewed within 48 hours.";

  const formSubmitText = formSec?.title?.trim() || "Submit Membership Application";
  const formSuccessTitle = formSec?.subtitle?.trim() || "Application Received";
  const rawSuccessMessage =
    formSec?.body?.trim() ||
    "Thank you, {name}. Our membership admissions director will review your details and reach out to you at {email} with your personal invitation.";
  const renderedSuccessMessage = rawSuccessMessage
    .replace("{name}", formData.name || "")
    .replace("{email}", formData.email || "");
  const formResetText = formSec?.imageUrl?.trim() || "Submit Another Inquiry";

  return (
    <PageFrame>
      {/* Hero Section */}
      <section className="relative border-b border-[var(--ink)] bg-neutral-900 text-white overflow-hidden min-h-[520px] md:min-h-[620px] flex items-center">
        <img
          src={heroImage}
          alt={heroTitle}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

        <div className="relative max-w-5xl mx-auto px-6 md:px-12 py-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--coral)]/20 border border-[var(--coral)]/40 text-[var(--coral)] text-xs font-mono uppercase tracking-[0.22em] font-extrabold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{heroEyebrow}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold uppercase tracking-tight leading-[0.95] text-white">
            {heroTitle}
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-neutral-200 max-w-3xl leading-relaxed">
            {heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={heroPrimaryLink}
              className="px-8 py-3.5 bg-[var(--coral)] hover:bg-[#d94a28] text-white font-extrabold uppercase text-xs md:text-sm tracking-wider rounded-sm transition-colors shadow-lg"
            >
              {heroPrimaryText}
            </a>
            <a
              href={heroSecondaryLink}
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold uppercase text-xs md:text-sm tracking-wider rounded-sm backdrop-blur-sm border border-white/20 transition-colors"
            >
              {heroSecondaryText}
            </a>
          </div>
        </div>
      </section>

      {/* Privileges Section */}
      <section
        id="privileges"
        className="border-b border-[var(--ink)] bg-[var(--paper)] py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.24em] font-extrabold text-[var(--coral)]">
              {privilegesSubtitle}
            </span>
            <h2 className="mt-2 text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-[var(--ink)]">
              {privilegesTitle}
            </h2>
            <p className="mt-4 text-sm md:text-base text-[var(--ink)]/80 leading-relaxed">
              {privilegesBody}
            </p>
          </div>

          {/* 2 columns until there is room for 4 readable cards (they were
              squeezed to ~150px of text per card at 1440px). */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-6 lg:gap-8">
            {privilegeCards.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[var(--ink)] p-8 flex flex-col justify-between rounded-sm shadow-sm hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="w-12 h-12 rounded-sm bg-[var(--coral)]/10 border border-[var(--coral)]/30 flex items-center justify-center text-[var(--coral)] mb-6">
                      {p.customImage ? (
                        <img src={p.customImage} alt={p.title} className="w-6 h-6 object-contain" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--coral)] font-bold mb-2">
                      {p.tag}
                    </div>
                    <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight text-[var(--ink)] mb-3">
                      {p.title}
                    </h3>
                    <p className="text-xs md:text-sm text-[var(--ink)]/75 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Passport benefit: full row under the 4 cards, links to the Passport section. */}
            <a
              href={passportCard.link}
              className="group md:col-span-2 2xl:col-span-4 bg-white border border-[var(--ink)] p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center gap-6"
            >
              <div className="w-12 h-12 shrink-0 rounded-sm bg-[var(--coral)]/10 border border-[var(--coral)]/30 flex items-center justify-center text-[var(--coral)]">
                {passportCard.customImage ? (
                  <img src={passportCard.customImage} alt="" className="w-6 h-6 object-contain" />
                ) : (
                  <passportCard.icon className="w-6 h-6" />
                )}
              </div>
              <div className="flex-1">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--coral)] font-bold mb-2">
                  {passportCard.tag}
                </div>
                <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight text-[var(--ink)] mb-2">
                  {passportCard.title}
                </h3>
                <p className="text-xs md:text-sm text-[var(--ink)]/75 leading-relaxed max-w-3xl">
                  {passportCard.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-[0.14em] text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 group-hover:text-[var(--coral-ink)] group-hover:border-[var(--coral-ink)] transition-colors self-start sm:self-center">
                {t("club.passportLink")}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Membership Application Section */}
      <section id="join" className="border-b border-[var(--ink)] bg-[#f6f4ee] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="bg-white border border-[var(--ink)] p-8 md:p-12 shadow-sm rounded-sm">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-mono uppercase tracking-[0.24em] font-extrabold text-[var(--coral)]">
                {ctaSubtitle}
              </span>
              <h2 className="mt-2 text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-[var(--ink)]">
                {ctaTitle}
              </h2>
              <p className="mt-3 text-xs md:text-sm text-[var(--ink)]/75 leading-relaxed">
                {ctaBody}
              </p>
            </div>

            {formSubmitted ? (
              <div className="text-center py-12 px-4 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
                <h3 className="text-2xl font-bold uppercase text-[var(--ink)]">
                  {formSuccessTitle}
                </h3>
                <p className="text-sm text-[var(--ink)]/80 max-w-md mx-auto">
                  {renderedSuccessMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 px-6 py-2.5 border border-[var(--ink)] text-xs uppercase font-extrabold tracking-wider hover:bg-neutral-100 transition-colors"
                >
                  {formResetText}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-mono font-extrabold uppercase tracking-wider text-[var(--ink)] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maya Lin"
                      className="w-full bg-[#faf9f6] border border-[var(--ink)] px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--coral)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono font-extrabold uppercase tracking-wider text-[var(--ink)] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. maya@example.com"
                      className="w-full bg-[#faf9f6] border border-[var(--ink)] px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--coral)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-mono font-extrabold uppercase tracking-wider text-[var(--ink)] mb-2">
                      Affiliation / Profession
                    </label>
                    <select
                      value={formData.profession}
                      onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                      className="w-full bg-[#faf9f6] border border-[var(--ink)] px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--coral)]"
                    >
                      <option value="architect">Practicing Architect</option>
                      <option value="interior_designer">Interior / Landscape Designer</option>
                      <option value="professor_academic">Academic / Architectural Historian</option>
                      <option value="student">Architecture Student</option>
                      <option value="aficionado">Architecture Enthusiast / Collector</option>
                      <option value="other">Other Creative Professional</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono font-extrabold uppercase tracking-wider text-[var(--ink)] mb-2">
                      City & Country of Residence
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. New York, USA"
                      className="w-full bg-[#faf9f6] border border-[var(--ink)] px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--coral)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-extrabold uppercase tracking-wider text-[var(--ink)] mb-2">
                    Destinations or Architects of Special Interest (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Tell us about the journeys, styles, or specific architects you are most eager to explore..."
                    className="w-full bg-[#faf9f6] border border-[var(--ink)] px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--coral)]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-[var(--ink)] hover:bg-[var(--coral)] text-white text-xs md:text-sm font-extrabold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                  >
                    <span>{submitting ? "Submitting..." : formSubmitText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

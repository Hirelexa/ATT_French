import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { fetchCmsPage, getCmsSection } from "@/lib/api";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Star,
  Lock,
  Leaf,
  MessageSquare,
  ArrowRight,
  Heart,
  Clock,
  ChevronUp,
  ChevronDown,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
} from "lucide-react";

const DEFAULT_COPYRIGHT = "© Artchitectours, All rights reserved";

export function Footer({ lang }: { lang?: string }) {
  const [copyright, setCopyright] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    fetchCmsPage("global-footer", lang)
      .then((page) => setCopyright(getCmsSection(page, "copyright")?.title || null))
      .catch(() => {});
  }, [lang]);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--ink)] text-[var(--paper)] border-t border-neutral-800 font-sans text-sm max-h-[85vh] overflow-y-auto shadow-2xl transition-all duration-300">
      {/* EXPANDABLE PANEL */}
      {isExpanded && (
        <div className="border-b border-neutral-800 divide-y divide-neutral-800/80">
          {/* 1. ASSISTANCE & INQUIRIES HERO STRIP */}
          <div className="bg-neutral-950/90 px-4 sm:px-6 md:px-8 py-5 md:py-6">
            <div className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 md:gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#f05d3b]">
                  Bespoke Architectural Journeys
                </span>
                <h3 className="text-base md:text-xl font-bold text-white tracking-tight">
                  Planning a group, corporate study, or custom itinerary?
                </h3>
                <p className="text-sm text-neutral-300 font-normal leading-relaxed">
                  Our practicing architect travel advisors assist with private study trips, university groups, and tailored route planning.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto flex-shrink-0">
                <a
                  href="https://wa.me/34934141572"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-[#f05d3b] hover:bg-[#f05d3b]/90 text-white font-medium text-xs tracking-wider uppercase transition-colors flex items-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
                <Link
                  to="/contact"
                  className="px-4 py-2 rounded-md border border-neutral-700 hover:border-white text-white font-medium text-xs tracking-wider uppercase transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Inquire Now</span>
                </Link>
                <a
                  href="tel:+34934141572"
                  className="px-4 py-2 rounded-md border border-neutral-800 hover:border-neutral-600 text-neutral-200 hover:text-white font-medium text-xs tracking-wider transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#f05d3b]" />
                  <span>+34 934 141 572</span>
                </a>
              </div>
            </div>
          </div>

          {/* 2. CREDIBILITY & TRUST DATA BAR */}
          <div className="bg-neutral-900/40 px-4 sm:px-6 md:px-8 py-3.5 md:py-4">
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-center">
              {/* Google Reviews with Real Multi-color Google Icon */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1.5 shadow-sm flex-shrink-0">
                  <svg className="w-full h-full" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-white text-sm mr-0.5">4.9</span>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#f05d3b] stroke-none" />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-300 font-medium">
                    250+ Verified Google Reviews
                  </p>
                </div>
              </div>

              {/* Official License */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-800 text-[#f05d3b] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white tracking-wide">
                    License GC-002148
                  </p>
                  <p className="text-xs text-neutral-400">
                    Official Travel Agency
                  </p>
                </div>
              </div>

              {/* Security & SSL */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-800 text-[#f05d3b] flex items-center justify-center flex-shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white tracking-wide">
                    256-Bit SSL Secured
                  </p>
                  <p className="text-xs text-neutral-400">
                    PCI-DSS Level 1 Safe
                  </p>
                </div>
              </div>

              {/* Sustainability */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-800 text-[#f05d3b] flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white tracking-wide">
                    100% Carbon Neutral
                  </p>
                  <p className="text-xs text-neutral-400">
                    Verified Reforestation
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. MAIN MULTI-COLUMN ARCHITECTURAL NAVIGATION */}
          <div className="px-4 sm:px-6 md:px-8 py-7 md:py-9 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {/* Column 1: Headquarters & Info */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#f05d3b]">
                  Headquarters
                </h4>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  Artchitectours is a licensed international travel agency curating specialized architecture tours and study trips led by practicing architects worldwide.
                </p>
                <div className="space-y-2.5 pt-1 text-sm text-neutral-200">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#f05d3b] flex-shrink-0 mt-0.5" />
                    <span>Calle Aribau 240, 7º 2ª, 08006 Barcelona, Spain</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#f05d3b] flex-shrink-0" />
                    <a href="tel:+34934141572" className="hover:text-[#f05d3b] transition-colors">
                      +34 934 141 572
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#f05d3b] flex-shrink-0" />
                    <a href="mailto:info@artchitectours.com" className="hover:text-[#f05d3b] transition-colors">
                      info@artchitectours.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#f05d3b] flex-shrink-0" />
                    <span>Mon – Fri: 09:00 – 19:00 CET</span>
                  </div>
                </div>
              </div>

              {/* Column 2: Architectural Tours */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#f05d3b]">
                  Curated Tours
                </h4>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li>
                    <Link to="/trips" className="hover:text-[#f05d3b] transition-colors flex items-center justify-between group py-0.5">
                      <span className="font-medium text-white group-hover:text-[#f05d3b]">All Scheduled Tours</span>
                      <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-[#f05d3b] transition-colors" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/make-your-own-trip/southern-france" className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      Southern France — Marseille to Firminy
                    </Link>
                  </li>
                  <li>
                    <Link to="/make-your-own-trip/lyon-and-basel" className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      Lyon & Basel — Le Corbusier & Rhine
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architecture-trip-to-chicago" }} className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      Chicago — FLW & Modernism
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architecture-trip-to-helsinki-alvar-aalto" }} className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      Finland — Alvar Aalto Architecture
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architectural-trip-to-brazil" }} className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      Brazil — Inhotim & Oscar Niemeyer
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Custom Travel & Services */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#f05d3b]">
                  Services & Planning
                </h4>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li>
                    <Link to="/make-your-own-trip" className="hover:text-[#f05d3b] transition-colors flex items-center justify-between group py-0.5">
                      <span className="font-medium text-white group-hover:text-[#f05d3b]">Make Your Own Trip Builder</span>
                      <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-[#f05d3b] transition-colors" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      Private Groups & Architectural Firms
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      University & Academic Study Programs
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      About Artchitectours
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-[#f05d3b] transition-colors block py-0.5">
                      Contact & Booking Inquiries
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: Global Impact & Partnerships */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#f05d3b]">
                  Global Impact
                </h4>
                <div className="p-3.5 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Heart className="w-4 h-4 text-[#f05d3b]" />
                    <span>UNICEF Corporate Partner</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Supporting child welfare and sustainable educational travel initiatives internationally.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1">
                  <span className="text-xs font-semibold text-white block">Payment Flexibility</span>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Structured installment plans, bank transfers, and corporate invoicing available upon request.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. BASELINE UTILITY STRIP: PAYMENT & SOCIAL */}
            <div className="mt-8 pt-5 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Payment Methods */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-neutral-400 mr-1">
                  Accepted Payments:
                </span>
                {["Visa", "Mastercard", "Amex", "Stripe", "Bank Wire"].map((method) => (
                  <span
                    key={method}
                    className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-xs font-medium text-neutral-300"
                  >
                    {method}
                  </span>
                ))}
              </div>

              {/* Social Channels */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-neutral-400 hidden sm:inline mr-1">
                  Follow Us:
                </span>
                {[
                  { name: "LinkedIn", href: "https://linkedin.com/company/artchitectours", icon: Linkedin },
                  { name: "Instagram", href: "https://instagram.com/artchitectours", icon: Instagram },
                  { name: "Facebook", href: "https://facebook.com/artchitectours", icon: Facebook },
                  { name: "YouTube", href: "https://youtube.com/@artchitectours", icon: Youtube },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-[#f05d3b] hover:bg-[#f05d3b] flex items-center justify-center transition-colors shadow-sm"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. PERSISTENT FIXED FOOTER BAR */}
      <div className="bg-[var(--ink)] text-[var(--paper)] h-[80px] md:h-[92px] px-6 md:px-12 flex items-center justify-between relative">
        {/* Left: Sole Brand Logo */}
        <Link to="/" className="flex items-center" aria-label="Artchitectours Home">
          <Logo className="h-9 md:h-11 w-auto" />
        </Link>

        {/* Center: Expand/Collapse Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          type="button"
          aria-label={isExpanded ? "Collapse footer details" : "Expand footer details"}
          className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-4 md:px-5 py-2 rounded-full border border-neutral-700 bg-neutral-950 text-neutral-200 hover:border-[#f05d3b] hover:text-[#f05d3b] transition-all cursor-pointer shadow-md group"
        >
          <span className="text-xs font-semibold uppercase tracking-widest hidden sm:inline">
            {isExpanded ? "Less Info" : "More Info"}
          </span>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-[#f05d3b] transition-transform group-hover:translate-y-0.5" />
          ) : (
            <ChevronUp className="w-4 h-4 text-[#f05d3b] transition-transform group-hover:-translate-y-0.5" />
          )}
        </button>

        {/* Right: Copyright */}
        <div className="text-xs md:text-sm font-normal uppercase text-neutral-400 text-right">
          {copyright || DEFAULT_COPYRIGHT}
        </div>
      </div>
    </footer>
  );
}

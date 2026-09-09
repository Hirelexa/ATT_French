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
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--ink)] text-[var(--paper)] border-t border-neutral-800 font-mono text-sm select-none max-h-[85vh] overflow-y-auto shadow-2xl transition-all duration-300">
      {/* EXPANDABLE PANEL */}
      {isExpanded && (
        <div className="border-b border-neutral-800 divide-y divide-neutral-800/80">
          {/* 1. ASSISTANCE & INQUIRIES HERO STRIP */}
          <div className="bg-neutral-950/90 px-4 sm:px-6 md:px-8 py-5 md:py-6">
            <div className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 md:gap-6">
              <div className="space-y-1 max-w-2xl">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f05d3b]">
                  Bespoke Architectural Journeys
                </span>
                <h3 className="text-sm md:text-lg font-bold uppercase tracking-wide text-white">
                  Planning a group, corporate study, or custom itinerary?
                </h3>
                <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                  Our practicing architect travel advisors assist with private study trips, university groups, and tailored route planning.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto flex-shrink-0">
                <a
                  href="https://wa.me/34934141572"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded bg-[#f05d3b] hover:bg-[#f05d3b]/90 text-white font-bold uppercase text-xs tracking-wider transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Chat</span>
                </a>
                <Link
                  to="/contact"
                  className="px-3.5 py-2 rounded border border-neutral-700 hover:border-neutral-400 text-white font-bold uppercase text-xs tracking-wider transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Inquire Now</span>
                </Link>
                <a
                  href="tel:+34934141572"
                  className="px-3.5 py-2 rounded border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white font-bold uppercase text-xs tracking-wider transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#f05d3b]" />
                  <span>+34 934 141 572</span>
                </a>
              </div>
            </div>
          </div>

          {/* 2. CREDIBILITY & TRUST DATA BAR */}
          <div className="bg-neutral-900/30 px-4 sm:px-6 md:px-8 py-3.5 md:py-4">
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-center">
              {/* Google Reviews */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-black text-xs flex-shrink-0">
                  G
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-white text-xs mr-0.5">4.9</span>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#f05d3b] stroke-none" />
                    ))}
                  </div>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    250+ Verified Reviews
                  </p>
                </div>
              </div>

              {/* Official License */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-800 text-[#f05d3b] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">
                    License GC-002148
                  </p>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    Official Travel Agency
                  </p>
                </div>
              </div>

              {/* Security & SSL */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-800 text-[#f05d3b] flex items-center justify-center flex-shrink-0">
                  <Lock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">
                    256-Bit SSL Secured
                  </p>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    PCI-DSS Level 1 Safe
                  </p>
                </div>
              </div>

              {/* Sustainability */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-800 text-[#f05d3b] flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">
                    100% Carbon Neutral
                  </p>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    Verified Offsetting
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. MAIN MULTI-COLUMN ARCHITECTURAL NAVIGATION */}
          <div className="px-4 sm:px-6 md:px-8 py-6 md:py-8 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {/* Column 1: Headquarters & Info */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f05d3b]">
                  Headquarters
                </h4>
                <p className="text-neutral-400 text-xs leading-relaxed font-sans">
                  Artchitectours is a licensed international travel agency curating specialized architecture tours and study trips led by practicing architects worldwide.
                </p>
                <div className="space-y-2 pt-1 text-xs text-neutral-300">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#f05d3b] flex-shrink-0 mt-0.5" />
                    <span>Calle Aribau 240, 7º 2ª, 08006 Barcelona, Spain</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#f05d3b] flex-shrink-0" />
                    <span>+34 934 141 572</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#f05d3b] flex-shrink-0" />
                    <span>info@artchitectours.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#f05d3b] flex-shrink-0" />
                    <span>Mon – Fri: 09:00 – 19:00 CET</span>
                  </div>
                </div>
              </div>

              {/* Column 2: Architectural Tours */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f05d3b]">
                  Curated Tours
                </h4>
                <ul className="space-y-2 text-xs text-neutral-300 font-sans">
                  <li>
                    <Link to="/trips" className="hover:text-[#f05d3b] transition-colors flex items-center justify-between group">
                      <span>All Scheduled Tours</span>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#f05d3b] transition-colors" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/make-your-own-trip/southern-france" className="hover:text-[#f05d3b] transition-colors block">
                      Southern France — Marseille to Firminy
                    </Link>
                  </li>
                  <li>
                    <Link to="/make-your-own-trip/lyon-and-basel" className="hover:text-[#f05d3b] transition-colors block">
                      Lyon & Basel — Le Corbusier & Rhine
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architecture-trip-to-chicago" }} className="hover:text-[#f05d3b] transition-colors block">
                      Chicago — FLW & Modernism
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architecture-trip-to-helsinki-alvar-aalto" }} className="hover:text-[#f05d3b] transition-colors block">
                      Finland — Alvar Aalto Architecture
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architectural-trip-to-brazil" }} className="hover:text-[#f05d3b] transition-colors block">
                      Brazil — Inhotim & Oscar Niemeyer
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Custom Travel & Services */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f05d3b]">
                  Services & Planning
                </h4>
                <ul className="space-y-2 text-xs text-neutral-300 font-sans">
                  <li>
                    <Link to="/make-your-own-trip" className="hover:text-[#f05d3b] transition-colors flex items-center justify-between group">
                      <span>Make Your Own Trip Builder</span>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#f05d3b] transition-colors" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:text-[#f05d3b] transition-colors block">
                      Private Groups & Architectural Firms
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:text-[#f05d3b] transition-colors block">
                      University & Academic Study Programs
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-[#f05d3b] transition-colors block">
                      About Artchitectours
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-[#f05d3b] transition-colors block">
                      Contact & Booking Inquiries
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: Global Impact & Partnerships */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f05d3b]">
                  Global Impact
                </h4>
                <div className="p-3 rounded bg-neutral-900/60 border border-neutral-800 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-white font-bold text-xs">
                    <Heart className="w-3 h-3 text-[#f05d3b]" />
                    <span>UNICEF Corporate Partner</span>
                  </div>
                  <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                    Supporting child welfare and sustainable educational travel initiatives internationally.
                  </p>
                </div>
                <div className="p-3 rounded bg-neutral-900/60 border border-neutral-800 space-y-1">
                  <span className="text-xs font-bold text-neutral-300 block">Payment Flexibility</span>
                  <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                    Structured installment plans, bank transfers, and corporate invoicing available upon request.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. BASELINE UTILITY STRIP: PAYMENT & SOCIAL */}
            <div className="mt-8 pt-5 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Payment Methods */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 mr-1.5">
                  Accepted Payments:
                </span>
                {["Visa", "Mastercard", "Amex", "Stripe", "Bank Wire"].map((method) => (
                  <span
                    key={method}
                    className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[10px] font-bold uppercase text-neutral-300"
                  >
                    {method}
                  </span>
                ))}
              </div>

              {/* Social Channels */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 hidden sm:inline mr-1">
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
                      className="w-7 h-7 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-[#f05d3b] hover:bg-[#f05d3b] flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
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
          className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-4 md:px-5 py-2 rounded-full border border-neutral-700 bg-neutral-950 text-neutral-300 hover:border-[#f05d3b] hover:text-[#f05d3b] transition-all cursor-pointer shadow-md group"
        >
          <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">
            {isExpanded ? "Less Info" : "More Info"}
          </span>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-[#f05d3b] transition-transform group-hover:translate-y-0.5" />
          ) : (
            <ChevronUp className="w-4 h-4 text-[#f05d3b] transition-transform group-hover:-translate-y-0.5" />
          )}
        </button>

        {/* Right: Copyright */}
        <div className="text-xs md:text-sm font-medium tracking-tight uppercase text-neutral-400 text-right">
          {copyright || DEFAULT_COPYRIGHT}
        </div>
      </div>
    </footer>
  );
}

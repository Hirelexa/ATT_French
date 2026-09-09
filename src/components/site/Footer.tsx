import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { fetchCmsPage, getCmsSection } from "@/lib/api";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  Star,
  Lock,
  Leaf,
  CheckCircle2,
  Headphones,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Heart,
  Globe,
  ExternalLink,
  Clock,
  ChevronUp,
  ChevronDown,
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
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--ink)] text-[var(--paper)] border-t border-[var(--ink)] font-mono text-sm select-none max-h-[85vh] overflow-y-auto shadow-2xl">
      {/* EXPANDABLE PANEL (Shown when user clicks the middle arrow) */}
      {isExpanded && (
        <div className="border-b border-neutral-800">
          {/* 1. TRUST & REVIEWS BANNER */}
          <div className="border-b border-neutral-800 bg-neutral-900/90 px-4 md:px-8 py-6">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {/* Google Reviews Badge */}
              <div className="flex items-center gap-4 p-4 rounded bg-black border border-neutral-800">
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center font-black text-xl shadow-sm">
                  G
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[#f05d3b]">
                    <span className="font-extrabold text-white text-base mr-1">4.9</span>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f05d3b] stroke-none" />
                    ))}
                  </div>
                  <p className="text-xs md:text-sm text-neutral-200 font-bold uppercase tracking-wider mt-1">
                    250+ Google Reviews
                  </p>
                </div>
              </div>

              {/* Official License & Guarantee */}
              <div className="flex items-center gap-4 p-4 rounded bg-black border border-neutral-800">
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-[#f05d3b]/20 text-[#f05d3b] flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[#f05d3b] font-extrabold text-xs md:text-sm uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Licensed Agency</span>
                  </div>
                  <p className="text-xs md:text-sm text-neutral-200 font-bold uppercase tracking-wider mt-1">
                    License No. GC-002148
                  </p>
                </div>
              </div>

              {/* 256-Bit SSL Security */}
              <div className="flex items-center gap-4 p-4 rounded bg-black border border-neutral-800">
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-[#f05d3b]/20 text-[#f05d3b] flex items-center justify-center">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[#f05d3b] font-extrabold text-xs md:text-sm uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>256-Bit Encryption</span>
                  </div>
                  <p className="text-xs md:text-sm text-neutral-200 font-bold uppercase tracking-wider mt-1">
                    PCI-DSS Level 1 Secure
                  </p>
                </div>
              </div>

              {/* 24/7 Architect Support */}
              <div className="flex items-center gap-4 p-4 rounded bg-black border border-neutral-800">
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-[#f05d3b]/20 text-[#f05d3b] flex items-center justify-center">
                  <Headphones className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[#f05d3b] font-extrabold text-xs md:text-sm uppercase tracking-wider">
                    <Phone className="w-4 h-4" />
                    <span>Architect Support</span>
                  </div>
                  <p className="text-xs md:text-sm text-neutral-200 font-bold tracking-wider mt-1">
                    +34 934 141 572
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. CUSTOMER ASSISTANCE SUPPORT BOX */}
          <div className="border-b border-neutral-800 bg-black px-4 md:px-8 py-6">
            <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-5 p-6 rounded border border-[#f05d3b]/60 bg-neutral-900">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#f05d3b] text-white rounded shadow-md mt-0.5">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base md:text-lg font-black uppercase text-white tracking-wider">
                    Need Help With Your Booking or Custom Itinerary?
                  </h4>
                  <p className="text-xs md:text-sm text-neutral-200 mt-1.5 max-w-3xl leading-relaxed">
                    Our architect travel advisors assist with high-value group reservations, corporate travel invoices, flexible installment schedules, and tailored route planning.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <a
                  href="https://wa.me/34934141572"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded bg-[#f05d3b] hover:bg-[#f05d3b]/90 text-white font-extrabold uppercase text-xs md:text-sm tracking-wider transition-colors flex items-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  href="tel:+34934141572"
                  className="px-4 py-2.5 rounded border border-[#f05d3b] text-[#f05d3b] hover:bg-[#f05d3b] hover:text-white font-extrabold uppercase text-xs md:text-sm tracking-wider transition-colors flex items-center gap-2 shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>+34 934 141 572</span>
                </a>
                <Link
                  to="/contact"
                  className="px-4 py-2.5 rounded border border-neutral-700 hover:border-white text-white font-extrabold uppercase text-xs md:text-sm tracking-wider transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Form</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 3. MAIN MULTI-COLUMN FOOTER NAVIGATION */}
          <div className="px-4 md:px-8 py-10 md:py-12 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              {/* Column 1: Company Info & HQ */}
              <div className="space-y-4">
                <Link to="/" className="inline-block">
                  <Logo className="h-11 w-auto text-white" />
                </Link>
                <p className="text-neutral-300 text-xs md:text-sm leading-relaxed font-sans">
                  Artchitectours is a licensed international travel agency specializing in architectural trips, study tours, and exclusive access itineraries curated by practicing architects.
                </p>
                <div className="space-y-3 pt-2 text-xs md:text-sm text-neutral-200">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#f05d3b] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>HQ Office:</strong> Calle Aribau 240, 7º 2ª, 08006 Barcelona, Spain
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#f05d3b] flex-shrink-0" />
                    <span>+34 934 141 572</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#f05d3b] flex-shrink-0" />
                    <span>info@artchitectours.com</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#f05d3b] flex-shrink-0" />
                    <span>Mon – Fri: 09:00 – 19:00 CET</span>
                  </div>
                </div>
              </div>

              {/* Column 2: Customer Support & Services */}
              <div className="space-y-4">
                <h3 className="text-sm md:text-base font-black uppercase tracking-[0.16em] text-white border-b border-neutral-800 pb-2.5">
                  Customer Support
                </h3>
                <ul className="space-y-3 text-xs md:text-sm text-neutral-200">
                  <li>
                    <Link to="/contact" className="hover:text-[#f05d3b] transition-colors flex items-center gap-2">
                      <span>Contact Us & Inquiries</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#f05d3b]" />
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/34934141572"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#f05d3b] transition-colors flex items-center gap-2"
                    >
                      <span>WhatsApp Live Assistance</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#f05d3b]" />
                    </a>
                  </li>
                  <li>
                    <Link to="/services" className="hover:text-[#f05d3b] transition-colors flex items-center gap-2">
                      <span>Services & Private Groups</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#f05d3b]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/make-your-own-trip" className="hover:text-[#f05d3b] transition-colors flex items-center gap-2">
                      <span>Make Your Own Trip Builder</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#f05d3b]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-[#f05d3b] transition-colors flex items-center gap-2">
                      <span>About Artchitectours</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#f05d3b]" />
                    </Link>
                  </li>
                  <li className="pt-1">
                    <span className="text-neutral-400 text-xs">Payment Help: Installments & Bank Transfer Support Available</span>
                  </li>
                </ul>
              </div>

              {/* Column 3: Featured Tours & Routes */}
              <div className="space-y-4">
                <h3 className="text-sm md:text-base font-black uppercase tracking-[0.16em] text-white border-b border-neutral-800 pb-2.5">
                  Architectural Tours
                </h3>
                <ul className="space-y-3 text-xs md:text-sm text-neutral-200">
                  <li>
                    <Link to="/trips" className="hover:text-[#f05d3b] transition-colors">
                      All Scheduled Architecture Tours
                    </Link>
                  </li>
                  <li>
                    <Link to="/make-your-own-trip/southern-france" className="hover:text-[#f05d3b] transition-colors">
                      Southern France — Marseille to Firminy
                    </Link>
                  </li>
                  <li>
                    <Link to="/make-your-own-trip/lyon-and-basel" className="hover:text-[#f05d3b] transition-colors">
                      Lyon & Basel — Le Corbusier & The Rhine
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architecture-trip-to-chicago" }} className="hover:text-[#f05d3b] transition-colors">
                      Chicago — FLW & Mies van der Rohe
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architecture-trip-to-helsinki-alvar-aalto" }} className="hover:text-[#f05d3b] transition-colors">
                      Finland — Alvar Aalto Architecture
                    </Link>
                  </li>
                  <li>
                    <Link to="/trips/$slug" params={{ slug: "architectural-trip-to-brazil" }} className="hover:text-[#f05d3b] transition-colors">
                      Brazil — Inhotim & Oscar Niemeyer
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: Sustainability & Trust Badges */}
              <div className="space-y-5">
                <h3 className="text-sm md:text-base font-black uppercase tracking-[0.16em] text-white border-b border-neutral-800 pb-2.5">
                  Sustainability & Partners
                </h3>
                
                {/* Sustainability Badge */}
                <div className="p-4 bg-black border border-neutral-800 rounded">
                  <div className="flex items-center gap-2 text-[#f05d3b] font-black uppercase text-xs md:text-sm">
                    <Leaf className="w-4 h-4" />
                    <span>100% Carbon Neutral</span>
                  </div>
                  <p className="text-xs text-neutral-300 mt-1.5 leading-snug">
                    We offset carbon emissions for transport and hotel stays through verified reforestation initiatives.
                  </p>
                </div>

                {/* UNICEF Partner */}
                <div className="p-4 bg-black border border-neutral-800 rounded">
                  <div className="flex items-center gap-2 text-[#f05d3b] font-black uppercase text-xs md:text-sm">
                    <Heart className="w-4 h-4" />
                    <span>UNICEF Corporate Partner</span>
                  </div>
                  <p className="text-xs text-neutral-300 mt-1.5 leading-snug">
                    Supporting international child welfare and sustainable educational travel programs worldwide.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. SOCIAL MEDIA & COMMUNITY LINKS */}
            <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm md:text-base uppercase font-black text-neutral-200">
                <Globe className="w-5 h-5 text-[#f05d3b]" />
                <span>Connect With Artchitectours:</span>
              </div>

              <div className="flex items-center gap-3">
                {["FB", "IG", "YT", "IN", "WA"].map((item) => (
                  <a
                    key={item}
                    href={
                      item === "FB"
                        ? "https://facebook.com/artchitectours"
                        : item === "IG"
                        ? "https://instagram.com/artchitectours"
                        : item === "YT"
                        ? "https://youtube.com/@artchitectours"
                        : item === "IN"
                        ? "https://linkedin.com/company/artchitectours"
                        : "https://wa.me/34934141572"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded bg-black border border-neutral-800 text-neutral-200 hover:text-white hover:bg-[#f05d3b] hover:border-[#f05d3b] flex items-center justify-center transition-colors text-xs md:text-sm font-black"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* 5. PAYMENT METHODS & SECURITY BADGES STRIP */}
            <div className="mt-10 pt-8 border-t border-neutral-800 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <span className="text-xs md:text-sm font-black uppercase tracking-wider text-neutral-300 block mb-2.5">
                  Supported Payment Methods:
                </span>
                <div className="flex flex-wrap items-center gap-2.5 text-xs md:text-sm font-black uppercase text-neutral-200">
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800">VISA</span>
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800">MASTERCARD</span>
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800">AMEX</span>
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800">STRIPE SECURE</span>
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800">BANK WIRE</span>
                </div>
              </div>

              <div className="md:text-right">
                <span className="text-xs md:text-sm font-black uppercase tracking-wider text-neutral-300 block mb-2.5">
                  Security & Guarantee Certifications:
                </span>
                <div className="flex flex-wrap items-center md:justify-end gap-2.5 text-xs md:text-sm font-bold text-neutral-200">
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800 text-[#f05d3b] flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    <span>SSL Encrypted</span>
                  </span>
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800 text-[#f05d3b] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Travel Guarantee</span>
                  </span>
                  <span className="px-3 py-1.5 rounded bg-black border border-neutral-800 text-[#f05d3b] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>License GC-002148</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. ORIGINAL UNCHANGED FOOTER BAR WITH CENTERED TOGGLE ARROW */}
      <div className="bg-[var(--ink)] text-[var(--paper)] h-[80px] md:h-[92px] px-4 md:px-8 flex items-center justify-between relative">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center">
          <Logo className="h-10 md:h-12 w-auto" />
        </Link>

        {/* Center: Toggle Arrow Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          type="button"
          aria-label={isExpanded ? "Collapse footer details" : "Expand footer details"}
          className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full border border-[#f05d3b] bg-black text-[#f05d3b] hover:bg-[#f05d3b] hover:text-white transition-all cursor-pointer shadow-md group"
        >
          <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">
            {isExpanded ? "LESS INFO" : "MORE INFO"}
          </span>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          ) : (
            <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          )}
        </button>

        {/* Right: Copyright */}
        <div className="text-sm md:text-lg font-medium tracking-[-0.01em] uppercase text-right">
          {copyright || DEFAULT_COPYRIGHT}
        </div>
      </div>
    </footer>
  );
}

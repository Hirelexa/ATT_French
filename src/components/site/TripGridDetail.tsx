import { Building2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CatalogBudgetDialog } from "@/components/site/CatalogBudgetDialog";
import type { Trip, HotelItem } from "@/components/site/TripCard";

type TabKey = "program" | "highlights" | "hotels" | "price" | "addons";

const TABS: { key: TabKey; label: string }[] = [
  { key: "program", label: "PROGRAM" },
  { key: "highlights", label: "HIGHLIGHTS" },
  { key: "hotels", label: "HOTELS" },
  { key: "price", label: "PRICE / TERMS" },
  { key: "addons", label: "ADD ONS" },
];

const COLLAPSED_PX = 56;

function hotelTitle(h: HotelItem | string): string {
  return typeof h === "string" ? h : h.title;
}

// ---- Each tab owns its own dedicated content component ----

import {
  sanitizeAndFormatParagraphs,
  cleanRawMarkup,
  cleanPriceZeros,
} from "@/lib/sanitizeProgramText";
import { responsiveImg, SIZES } from "@/lib/images";

function ProgramPanel({
  programDays,
  onDayHover,
}: {
  programDays: NonNullable<Trip["program"]>;
  onDayHover: (images: string[] | undefined) => void;
}) {
  if (programDays.length === 0) {
    return (
      <div className="text-sm font-mono text-[var(--ink)]/80 uppercase tracking-wider font-semibold">
        The day-by-day programme for this trip is available on request.
      </div>
    );
  }
  return (
    <>
      {programDays.map((dayItem, index) => {
        const hasImages = (dayItem.images?.length ?? 0) > 0;
        const cleanTitle = cleanRawMarkup(dayItem.title || "");
        const paragraphs = sanitizeAndFormatParagraphs(
          dayItem.body || dayItem.title || "No body content for this day.",
        );

        return (
          <div
            key={index}
            onMouseEnter={() => hasImages && onDayHover(dayItem.images)}
            onMouseLeave={() => hasImages && onDayHover(undefined)}
            className={`flex flex-col items-start space-y-2.5 -mx-2 px-2.5 py-2.5 rounded-lg transition-colors ${
              hasImages ? "cursor-pointer hover:bg-[var(--paleblue)]/40" : ""
            }`}
          >
            <span className="bg-[var(--coral)] text-[var(--ink)] font-mono font-bold text-xs md:text-sm px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              {cleanRawMarkup(dayItem.date) || `Day ${index + 1}`}
            </span>
            <div className="pt-1 w-full">
              {cleanTitle && (
                <div className="font-mono text-sm md:text-base font-extrabold uppercase tracking-wide mb-2 text-[var(--ink)]">
                  {cleanTitle}
                </div>
              )}
              <div className="space-y-2.5">
                {paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-mono text-sm md:text-base leading-relaxed text-[var(--ink)] tracking-wide font-normal"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export type DetailedItem = { text: string; image?: string | null };

function HighlightsPanel({
  highlights,
  detailed,
  onHover,
}: {
  highlights: string[];
  detailed?: DetailedItem[];
  onHover?: (images: string[] | undefined) => void;
}) {
  // When the caller supplies per-item images (e.g. Make Your Own Trip),
  // hovering a highlight swaps the hero image, matching the itinerary panel.
  if (detailed && detailed.length > 0) {
    return (
      <ul className="space-y-3.5">
        {detailed.map((h, i) => {
          const hasImg = !!h.image;
          return (
            <li
              key={i}
              onMouseEnter={() => hasImg && onHover?.([h.image as string])}
              onMouseLeave={() => hasImg && onHover?.(undefined)}
              className={`flex items-start gap-2.5 text-sm md:text-base leading-relaxed font-medium text-[var(--ink)] -mx-2 px-2.5 py-2 rounded-lg transition-colors ${
                hasImg ? "cursor-pointer hover:bg-[var(--paleblue)]/40" : ""
              }`}
            >
              <span className="text-[var(--coral)] font-bold shrink-0 text-base">·</span>
              <span>{cleanRawMarkup(h.text)}</span>
            </li>
          );
        })}
      </ul>
    );
  }
  if (highlights.length === 0) {
    return (
      <div className="text-sm font-mono text-[var(--ink)]/80 uppercase tracking-wider font-semibold">
        Highlights for this trip are available on request.
      </div>
    );
  }
  return (
    <ul className="space-y-3.5">
      {highlights.map((h, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-sm md:text-base leading-relaxed font-medium text-[var(--ink)]"
        >
          <span className="text-[var(--coral-ink)] font-bold shrink-0 text-base">·</span>
          <span>{cleanRawMarkup(h)}</span>
        </li>
      ))}
    </ul>
  );
}

function HotelsPanel({
  hotels,
  destination,
}: {
  hotels: NonNullable<Trip["hotels"]>;
  destination?: string;
}) {
  if (hotels.length === 0) {
    return (
      <div className="text-sm font-mono text-[var(--ink)]/80 uppercase tracking-wider font-semibold">
        Hotel details are confirmed on request.
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {hotels.map((h, i) => {
        const item = typeof h === "string" ? null : h;
        const title = cleanRawMarkup(hotelTitle(h));
        return (
          <div key={i} className="flex items-start gap-3.5 border-b border-[var(--ink)]/20 pb-3.5">
            {item?.image && (
              <img
                {...responsiveImg(item.image, SIZES.thumb, 480)}
                loading="lazy"
                alt={title}
                className="w-18 h-18 object-cover shrink-0 border border-[var(--ink)]/30"
              />
            )}
            <div className="flex-1 space-y-1.5">
              <div className="font-extrabold text-sm md:text-base uppercase tracking-wide text-[var(--ink)]">
                {title}
              </div>
              {item?.location && (
                <div className="text-xs md:text-sm text-[var(--ink)] font-medium">
                  📍 {cleanRawMarkup(item.location)}
                </div>
              )}
              {item?.rating && (
                <div className="text-xs md:text-sm text-[var(--ink)] font-medium">
                  {cleanRawMarkup(item.rating)}
                </div>
              )}
              {item?.price && (
                <div className="text-xs md:text-sm font-bold text-[var(--coral-ink)]">
                  {cleanRawMarkup(item.price)}
                </div>
              )}
            </div>
          </div>
        );
      })}
      <div className="mt-6 pt-4 border-t-2 border-[var(--ink)]/20 bg-[var(--paleblue)]/40 p-4 border border-[var(--ink)]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-[var(--coral)]" />
            Accommodations
          </div>
          <p className="text-[11px] text-[var(--ink)]/75 leading-tight">
            You can select Artchitectours accommodations or choose to arrange your own hotel
            independently for each travel day during booking.
          </p>
        </div>
      </div>
    </div>
  );
}

function PriceTermsPanel({
  trip,
  departures,
  onProceedToBudget,
}: {
  trip: Trip;
  departures: NonNullable<Trip["departures"]>;
  onProceedToBudget: (date?: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs md:text-sm uppercase tracking-wider font-extrabold text-[var(--ink)] mb-1.5">
          Price
        </div>
        <div className="text-2xl md:text-3xl font-black text-[var(--coral-ink)]">
          {cleanRawMarkup(trip.price || "On request")}
        </div>
      </div>

      {departures.length > 0 && (
        <div>
          <div className="text-xs md:text-sm uppercase tracking-wider font-extrabold text-[var(--ink)] mb-2">
            Available departures
          </div>
          <div className="space-y-2">
            {departures.map((d) => {
              const isFull = (d.availableSlots ?? 0) <= 0;
              return (
                <button
                  key={d.tourId}
                  disabled={isFull}
                  onClick={() => !isFull && onProceedToBudget(d.date)}
                  className={`w-full flex items-center justify-between text-left px-3.5 py-2.5 text-sm font-bold uppercase border transition-colors ${
                    isFull
                      ? "border-neutral-300 bg-neutral-100 text-neutral-400 cursor-not-allowed"
                      : "border-[var(--ink)]/30 hover:border-[var(--ink)] hover:bg-[var(--coral)] hover:text-[var(--ink)] cursor-pointer"
                  }`}
                >
                  <span>{cleanRawMarkup(d.date)}</span>
                  <span className="text-xs font-semibold">
                    {isFull ? "Full" : `${d.availableSlots} spots`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(trip.included?.length ?? 0) > 0 && (
        <div>
          <div className="text-xs md:text-sm uppercase tracking-wider font-extrabold text-[var(--ink)] mb-2">
            Included
          </div>
          <ul className="space-y-1.5">
            {trip.included!.map((item, i) => (
              <li
                key={i}
                className="text-sm md:text-base leading-relaxed text-[var(--ink)] font-medium"
              >
                + {cleanRawMarkup(item)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(trip.notIncluded?.length ?? 0) > 0 && (
        <div>
          <div className="text-xs md:text-sm uppercase tracking-wider font-extrabold text-[var(--ink)] mb-2">
            Not included
          </div>
          <ul className="space-y-1.5">
            {trip.notIncluded!.map((item, i) => (
              <li
                key={i}
                className="text-sm md:text-base leading-relaxed text-[var(--ink)] font-medium"
              >
                − {cleanRawMarkup(item)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(trip.bookingConditions?.length ?? 0) > 0 && (
        <div>
          <div className="text-xs md:text-sm uppercase tracking-wider font-extrabold text-[var(--ink)] mb-2">
            Booking conditions
          </div>
          <ul className="space-y-1.5">
            {trip.bookingConditions!.map((item, i) => (
              <li
                key={i}
                className="text-sm md:text-base leading-relaxed text-[var(--ink)] font-medium"
              >
                {cleanRawMarkup(item)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(trip.cancellation?.length ?? 0) > 0 && (
        <div>
          <div className="text-xs md:text-sm uppercase tracking-wider font-extrabold text-[var(--ink)] mb-2">
            Cancellation
          </div>
          <ul className="space-y-1.5">
            {trip.cancellation!.map((item, i) => (
              <li
                key={i}
                className="text-sm md:text-base leading-relaxed text-[var(--ink)] font-medium"
              >
                {cleanRawMarkup(item)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function cleanAddonText(text: string): string {
  const cleaned = cleanPriceZeros(cleanRawMarkup(text));
  if (!cleaned) return "";

  const colonPos = cleaned.indexOf(":");
  if (colonPos !== -1) {
    const beforeColon = cleaned.substring(0, colonPos).trim();
    const afterColon = cleaned.substring(colonPos + 1).trim();

    const wordsBefore = beforeColon.toLowerCase().replace(/[^a-z0-9]/g, "");
    const wordsAfter = afterColon.toLowerCase().replace(/[^a-z0-9]/g, "");

    if (
      wordsBefore &&
      wordsAfter &&
      (wordsBefore.includes(wordsAfter) ||
        wordsAfter.includes(wordsBefore) ||
        wordsBefore === wordsAfter)
    ) {
      return cleanPriceZeros(beforeColon);
    }

    const cleanedAfter = afterColon.replace(/^(?:optional|opcional|optionnel)[:\s-]*/gi, "").trim();
    const normCleanedAfter = cleanedAfter.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (
      wordsBefore &&
      normCleanedAfter &&
      (wordsBefore.includes(normCleanedAfter) || normCleanedAfter.includes(wordsBefore))
    ) {
      return cleanPriceZeros(beforeColon);
    }
  }

  const colonMatch = cleaned.match(/^(.*?):\s*(€?\s*\d+(?:\.\d+)?)\s*$/i);
  if (colonMatch) {
    const mainPart = colonMatch[1].trim();
    const suffixPriceStr = colonMatch[2].trim();
    const suffixNum = suffixPriceStr.replace(/\D/g, "");
    if (suffixNum) {
      const euroMatch = mainPart.match(/€\s*(\d+(?:\.\d+)?)/i);
      const mainNum = euroMatch ? euroMatch[1].replace(/\D/g, "") : "";
      if (
        (mainNum && (mainNum.startsWith(suffixNum) || suffixNum.startsWith(mainNum))) ||
        mainPart.includes(suffixPriceStr) ||
        (mainNum && mainNum === suffixNum)
      ) {
        return cleanPriceZeros(mainPart);
      }
    }
  }
  return cleanPriceZeros(cleaned.replace(/;+\s*$/, ""));
}

function AddOnsPanel({
  addons,
  detailed,
  onHover,
}: {
  addons: string[];
  detailed?: DetailedItem[];
  onHover?: (images: string[] | undefined) => void;
}) {
  const useDetailed = detailed && detailed.length > 0;
  return (
    <div className="space-y-4">
      {useDetailed ? (
        <ul className="space-y-3.5">
          {detailed!.map((a, i) => {
            const hasImg = !!a.image;
            return (
              <li
                key={i}
                onMouseEnter={() => hasImg && onHover?.([a.image as string])}
                onMouseLeave={() => hasImg && onHover?.(undefined)}
                className={`flex items-start gap-2.5 text-sm md:text-base leading-relaxed font-medium text-[var(--ink)] -mx-2 px-2.5 py-2 rounded-lg transition-colors ${
                  hasImg ? "cursor-pointer hover:bg-[var(--paleblue)]/40" : ""
                }`}
              >
                <span className="text-[var(--coral-ink)] font-bold shrink-0 text-base">·</span>
                <span>{cleanAddonText(a.text)}</span>
              </li>
            );
          })}
        </ul>
      ) : addons.length === 0 ? (
        <div className="text-sm font-mono text-[var(--ink)]/80 uppercase tracking-wider font-semibold">
          No optional add-ons for this trip.
        </div>
      ) : (
        <ul className="space-y-3.5">
          {addons.map((a, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm md:text-base leading-relaxed font-medium text-[var(--ink)]"
            >
              <span className="text-[var(--coral-ink)] font-bold shrink-0 text-base">·</span>
              <span>{cleanAddonText(a)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

interface TripGridDetailProps {
  trip?: Trip | null;
  isLoading?: boolean;
  isError?: boolean;
  error?: string | null;
  onRetry?: () => void;
  /** Override the "GET MY BUDGET" / departure CTA target (e.g. the Make Your
   *  Own Trip flow uses this to route to its own wizard instead of /book). */
  onProceedToBudget?: (date?: string) => void;
  /** Optional per-item images for the HIGHLIGHTS / ADD ONS tabs — when present,
   *  hovering an item swaps the hero image (same behaviour as the itinerary). */
  highlightsDetailed?: DetailedItem[];
  addonsDetailed?: DetailedItem[];
}

export function TripGridDetail({
  trip,
  isLoading = false,
  isError = false,
  error = null,
  onRetry,
  onProceedToBudget,
  highlightsDetailed,
  addonsDetailed,
}: TripGridDetailProps) {
  const navigate = useNavigate();
  // No panel is pre-opened — every tab, including Program, only expands
  // once clicked. Clicking the open tab again collapses it.
  const [activeTab, setActiveTab] = useState<TabKey | null>("program");
  // Hovering a day with its own photos (real per-day images from the trip's
  // WordPress content) swaps the hero image; leaving it reverts to the
  // trip's default cover image.
  const [hoveredDayImages, setHoveredDayImages] = useState<string[] | undefined>(undefined);
  // Catalog trips: "Get My Budget" opens the enquiry popup instead of the booking engine.
  const [budgetOpen, setBudgetOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[500px] border-2 border-[var(--ink)] font-mono bg-[var(--paper)]">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--ink)] border-t-transparent rounded-full mb-4" />
        <span className="text-xs uppercase tracking-[0.2em] font-bold">Loading trip details…</span>
      </div>
    );
  }

  if (isError || !trip) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[500px] border-2 border-[var(--ink)] font-mono bg-[#FFF5F5]">
        <div className="text-sm font-bold uppercase tracking-[0.15em] text-red-600 mb-2">
          {error ?? "Failed to fetch dynamic trip details from backend API"}
        </div>
        <p className="text-xs text-black/70 mb-4 max-w-md text-center">
          Please verify backend service API availability.
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-[var(--ink)] text-[var(--paper)] px-4 py-2 text-xs font-bold uppercase tracking-widest border border-[var(--ink)] hover:bg-neutral-800 transition-colors"
          >
            Retry API Request
          </button>
        )}
      </div>
    );
  }

  const safeTrip = trip;
  const programDays = trip.program ?? [];
  const highlights = trip.highlights ?? [];
  const hotels = trip.hotels ?? [];
  const addons = trip.addons ?? [];
  const departures = trip.departures ?? [];

  const handleProceedToBudget = (date?: string) => {
    if (trip.mapCategoryOverride === "catalog") {
      setBudgetOpen(true);
      return;
    }
    if (onProceedToBudget) {
      onProceedToBudget(date);
      return;
    }
    navigate({
      to: "/book/$slug",
      params: { slug: trip.slug },
      search: {
        date: date || undefined,
        tourId: departures.find((d) => d.date === date)?.tourId,
      },
    });
  };

  function renderPanelContent(key: TabKey) {
    switch (key) {
      case "program":
        return <ProgramPanel programDays={programDays} onDayHover={setHoveredDayImages} />;
      case "highlights":
        return (
          <HighlightsPanel
            highlights={highlights}
            detailed={highlightsDetailed}
            onHover={setHoveredDayImages}
          />
        );
      case "hotels":
        return <HotelsPanel hotels={hotels} destination={trip.destination || trip.country} />;
      case "price":
        return (
          <PriceTermsPanel
            trip={safeTrip}
            departures={departures}
            onProceedToBudget={handleProceedToBudget}
          />
        );
      case "addons":
        return (
          <AddOnsPanel addons={addons} detailed={addonsDetailed} onHover={setHoveredDayImages} />
        );
    }
  }

  return (
    <div className="w-full font-mono bg-[var(--paper)] text-[var(--ink)]">
      {trip.mapCategoryOverride === "catalog" && (
        <CatalogBudgetDialog
          open={budgetOpen}
          onOpenChange={setBudgetOpen}
          tripName={trip.destination}
          tripSlug={trip.slug}
        />
      )}
      <div className="flex flex-col lg:flex-row border-2 border-[var(--ink)] lg:h-[680px]">
        {/* LEFT: hero image — swaps to the hovered day's own photo (when the
            trip has real per-day images) and reverts on mouse-leave; falls
            back to the trip's default cover image otherwise. */}
        <div className="lg:w-1/2 shrink-0 h-72 lg:h-full overflow-hidden bg-neutral-900 border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--ink)] relative">
          {trip.image || hoveredDayImages?.[0] ? (
            <img
              {...responsiveImg(hoveredDayImages?.[0] || trip.image, SIZES.half, 1200)}
              alt={trip.destination}
              width={1200}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center transition-opacity duration-200"
            />
          ) : (
            <div aria-hidden className="w-full h-full" />
          )}
          {hoveredDayImages && hoveredDayImages.length > 0 && (
            <span className="absolute bottom-3 left-3 bg-[var(--ink)]/80 text-[var(--paper)] font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">
              Day photo
            </span>
          )}
          <button
            onClick={() => handleProceedToBudget(departures[0]?.date)}
            className="absolute bottom-4 right-4 bg-[var(--coral)] hover:opacity-90 text-[var(--ink)] font-mono font-extrabold text-sm md:text-base uppercase px-6 py-2.5 rounded-full border border-[var(--ink)] shadow-[2px_2px_0_0_var(--ink)] transition-transform active:translate-y-0.5 tracking-wide cursor-pointer"
          >
            • {(trip.bookingCtaLabel ?? "GET MY BUDGET").toUpperCase()} •
          </button>
        </div>

        {/* RIGHT (DESKTOP): horizontal accordion — one panel expands at a time, the
            other 4 collapse to a fixed-width vertical-label column. */}
        <div className="hidden lg:flex flex-1 flex-row overflow-hidden">
          {TABS.map((tab) => {
            const expanded = activeTab === tab.key;
            return (
              <div
                key={tab.key}
                className="h-full flex flex-row overflow-hidden border-r border-[var(--ink)]/20 last:border-r-0 shrink-0"
                style={{
                  flex: expanded ? "1 1 0%" : `0 0 ${COLLAPSED_PX}px`,
                  transition: "flex 350ms ease-in-out",
                }}
              >
                {/* Content area: grows to fill when expanded, shrinks to 0 when collapsed */}
                <div
                  // Scrollable panel must be reachable by keyboard (WCAG 2.1.1).
                  tabIndex={expanded ? 0 : -1}
                  role={expanded ? "region" : undefined}
                  aria-label={expanded ? tab.label : undefined}
                  className={`h-full overflow-y-auto focus-visible:outline-2 focus-visible:outline-[var(--ink)] ${expanded ? "border-r border-[var(--ink)]/20" : ""}`}
                  style={{
                    flex: expanded ? "1 1 0%" : "0 0 0px",
                    transition: "flex 350ms ease-in-out",
                  }}
                >
                  {expanded && (
                    <div className="p-6 md:p-8 space-y-6 min-w-[240px]">
                      {renderPanelContent(tab.key)}
                    </div>
                  )}
                </div>

                {/* Vertical Label Area */}
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setActiveTab(expanded ? null : tab.key)}
                  className="h-full shrink-0 flex items-center justify-center group cursor-pointer"
                  style={{ width: `${COLLAPSED_PX}px` }}
                >
                  <span
                    className={`font-mono font-extrabold text-xs md:text-sm tracking-[0.14em] uppercase whitespace-nowrap rounded-2xl px-2 py-3 transition-colors ${
                      expanded ? "" : "bg-[var(--paleblue)] group-hover:opacity-80"
                    }`}
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {tab.label} ·
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* RIGHT (MOBILE): vertical accordion — panels stack vertically and expand naturally */}
        <div className="flex lg:hidden flex-col w-full divide-y divide-[var(--ink)] border-t border-[var(--ink)]/20 lg:border-t-0">
          {TABS.map((tab) => {
            const expanded = activeTab === tab.key;
            return (
              <div key={tab.key} className="flex flex-col">
                {/* Tab Header Button */}
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`trip-panel-${tab.key}`}
                  onClick={() => setActiveTab(expanded ? null : tab.key)}
                  className={`w-full flex items-center justify-between px-5 py-4 text-left font-mono font-extrabold text-sm md:text-base tracking-[0.15em] uppercase transition-colors duration-150 cursor-pointer ${
                    expanded
                      ? "bg-[var(--paleblue)] text-[var(--ink)]"
                      : "bg-[var(--paper)] text-[var(--ink)]/80 hover:bg-[var(--paleblue)]/40"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    aria-hidden
                    className="text-[14px] font-mono leading-none font-bold shrink-0 ml-4"
                  >
                    {expanded ? "[-]" : "[+]"}
                  </span>
                </button>

                {/* Tab Content Panel — always rendered (hidden while collapsed) so the
                    full programme, hotels and conditions are in the server HTML. */}
                <div
                  id={`trip-panel-${tab.key}`}
                  hidden={!expanded}
                  className="p-5 bg-[var(--paper)] border-t border-[var(--ink)]/10 space-y-6 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  {renderPanelContent(tab.key)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

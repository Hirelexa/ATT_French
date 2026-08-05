import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { Trip, HotelItem } from "@/components/site/TripCard";

type TabKey = "program" | "highlights" | "hotels" | "price" | "addons";

const TABS: { key: TabKey; label: string }[] = [
  { key: "program", label: "PROGRAM" },
  { key: "highlights", label: "HIGHLIGHTS" },
  { key: "hotels", label: "HOTELS" },
  { key: "price", label: "PRICE / TERMS" },
  { key: "addons", label: "ADD ONS" },
];

function hotelTitle(h: HotelItem | string): string {
  return typeof h === "string" ? h : h.title;
}

interface TripGridDetailProps {
  trip?: Trip | null;
  isLoading?: boolean;
  isError?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export function TripGridDetail({
  trip,
  isLoading = false,
  isError = false,
  error = null,
  onRetry,
}: TripGridDetailProps) {
  const navigate = useNavigate();
  // No tab is pre-opened — every tab, including Program, only shows its
  // content once the user clicks it, so all 5 behave identically.
  const [activeTab, setActiveTab] = useState<TabKey | null>(null);

  if (isLoading) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[500px] border-2 border-[var(--ink)] font-mono bg-[var(--paper)]">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--ink)] border-t-transparent rounded-full mb-4" />
        <span className="text-xs uppercase tracking-[0.2em] font-bold">Fetching dynamic tour data from API...</span>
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

  const programDays = trip.program ?? [];
  const highlights = trip.highlights ?? [];
  const hotels = trip.hotels ?? [];
  const addons = trip.addons ?? [];
  const departures = trip.departures ?? [];

  const handleProceedToBudget = (date?: string) => {
    navigate({
      to: "/book/$slug",
      params: { slug: trip.slug },
      search: {
        date: date || undefined,
        tourId: departures.find((d) => d.date === date)?.tourId,
      },
    });
  };

  return (
    <div className="w-full font-mono bg-[var(--paper)] text-[var(--ink)]">
      <div className="flex flex-col lg:flex-row border-2 border-[var(--ink)] lg:h-[680px]">
        {/* LEFT: hero image */}
        <div className="lg:w-1/2 shrink-0 h-72 lg:h-full overflow-hidden bg-neutral-900 border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--ink)]">
          {trip.image ? (
            <img
              src={trip.image}
              alt={trip.destination}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white text-xs uppercase p-4 text-center">
              No hero image returned from API
            </div>
          )}
        </div>

        {/* RIGHT: tabbed content + vertical tab rail */}
        <div className="flex-1 flex overflow-hidden">
          {/* Active tab content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            {activeTab === null && (
              <div className="h-full flex items-center justify-center text-xs font-mono text-[var(--ink)]/50 uppercase tracking-wider text-center">
                Select a tab to view program, highlights, hotels, price &amp; terms or add-ons.
              </div>
            )}

            {activeTab === "program" && (
              programDays.length > 0 ? (
                programDays.map((dayItem, index) => (
                  <div key={index} className="flex flex-col items-start space-y-2">
                    <span className="bg-[var(--coral)] text-[var(--paper)] font-mono font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                      {dayItem.date || `Day ${index + 1}`}
                    </span>
                    <div className="pt-1">
                      {dayItem.title && (
                        <div className="font-mono text-xs font-bold uppercase tracking-wide mb-1">
                          {dayItem.title}
                        </div>
                      )}
                      <p className="font-mono text-xs md:text-[13px] leading-relaxed text-[var(--ink)]/90 tracking-wide">
                        {dayItem.body || dayItem.title || "No body content for this day."}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs font-mono text-[var(--ink)]/60 uppercase tracking-wider">
                  No itinerary program days returned from API.
                </div>
              )
            )}

            {activeTab === "highlights" && (
              highlights.length > 0 ? (
                <ul className="space-y-3">
                  {highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs md:text-[13px] leading-relaxed">
                      <span className="text-[var(--coral)] font-bold shrink-0">·</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-xs font-mono text-[var(--ink)]/60 uppercase tracking-wider">
                  No highlights returned from API.
                </div>
              )
            )}

            {activeTab === "hotels" && (
              hotels.length > 0 ? (
                <div className="space-y-4">
                  {hotels.map((h, i) => {
                    const item = typeof h === "string" ? null : h;
                    return (
                      <div key={i} className="flex items-start gap-3 border-b border-[var(--ink)]/15 pb-3">
                        {item?.image && (
                          <img
                            src={item.image}
                            alt={hotelTitle(h)}
                            className="w-16 h-16 object-cover shrink-0 border border-[var(--ink)]/20"
                          />
                        )}
                        <div className="flex-1 space-y-1">
                          <div className="font-bold text-xs uppercase tracking-wide">{hotelTitle(h)}</div>
                          {item?.location && (
                            <div className="text-[11px] text-[var(--ink)]/70">📍 {item.location}</div>
                          )}
                          {item?.rating && (
                            <div className="text-[11px] text-[var(--ink)]/70">{item.rating}</div>
                          )}
                          {item?.price && (
                            <div className="text-[11px] font-bold text-[var(--coral)]">{item.price}</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs font-mono text-[var(--ink)]/60 uppercase tracking-wider">
                  No hotel details returned from API.
                </div>
              )
            )}

            {activeTab === "price" && (
              <div className="space-y-6">
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-[var(--ink)]/60 mb-1">Price</div>
                  <div className="text-2xl font-black text-[var(--coral)]">{trip.price || "On request"}</div>
                </div>

                {departures.length > 0 && (
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-[var(--ink)]/60 mb-2">Available departures</div>
                    <div className="space-y-1.5">
                      {departures.map((d) => (
                        <button
                          key={d.tourId}
                          onClick={() => handleProceedToBudget(d.date)}
                          className="w-full flex items-center justify-between text-left px-3 py-2 text-xs font-bold uppercase border border-[var(--ink)]/20 hover:border-[var(--ink)] hover:bg-[var(--coral)] hover:text-[var(--paper)] transition-colors"
                        >
                          <span>{d.date}</span>
                          <span className="text-[10px] font-normal">{d.availableSlots} spots</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(trip.included?.length ?? 0) > 0 && (
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-[var(--ink)]/60 mb-2">Included</div>
                    <ul className="space-y-1">
                      {trip.included!.map((item, i) => (
                        <li key={i} className="text-xs leading-relaxed">+ {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {(trip.notIncluded?.length ?? 0) > 0 && (
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-[var(--ink)]/60 mb-2">Not included</div>
                    <ul className="space-y-1">
                      {trip.notIncluded!.map((item, i) => (
                        <li key={i} className="text-xs leading-relaxed">− {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {(trip.bookingConditions?.length ?? 0) > 0 && (
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-[var(--ink)]/60 mb-2">Booking conditions</div>
                    <ul className="space-y-1">
                      {trip.bookingConditions!.map((item, i) => (
                        <li key={i} className="text-xs leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {(trip.cancellation?.length ?? 0) > 0 && (
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-[var(--ink)]/60 mb-2">Cancellation</div>
                    <ul className="space-y-1">
                      {trip.cancellation!.map((item, i) => (
                        <li key={i} className="text-xs leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  onClick={() => handleProceedToBudget(departures[0]?.date)}
                  className="bg-[var(--coral)] hover:opacity-90 text-[var(--paper)] font-mono font-bold text-xs md:text-sm uppercase px-6 py-2.5 rounded-full border border-[var(--ink)] shadow-[2px_2px_0_0_var(--ink)] transition-transform active:translate-y-0.5 tracking-wide"
                >
                  • GET MY BUDGET •
                </button>
              </div>
            )}

            {activeTab === "addons" && (
              addons.length > 0 ? (
                <ul className="space-y-3">
                  {addons.map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs md:text-[13px] leading-relaxed">
                      <span className="text-[var(--coral)] font-bold shrink-0">·</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-xs font-mono text-[var(--ink)]/60 uppercase tracking-wider">
                  No add-ons returned from API.
                </div>
              )
            )}
          </div>

          {/* Tab rail — vertical-text columns side by side (not stacked rows),
              matching the site's nav pill treatment (var(--paleblue) highlight). */}
          <div className="shrink-0 border-l-2 border-[var(--ink)] flex flex-row h-full">
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="h-full flex items-center justify-center border-r border-[var(--ink)]/20 last:border-r-0 px-1.5 py-3 group"
                >
                  <span
                    className={
                      "font-mono font-extrabold text-[11px] md:text-xs tracking-[0.12em] uppercase whitespace-nowrap rounded-2xl px-2 py-3 transition-colors " +
                      (active
                        ? "bg-[var(--paleblue)]"
                        : "group-hover:bg-[var(--paleblue)]/60")
                    }
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {tab.label} ·
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

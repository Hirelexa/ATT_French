import { useState, useRef, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { Trip, HotelItem, TransportOption } from "@/components/site/TripCard";

type TransportMode = "FLIGHTS" | "TRAIN" | "CAR";

/**
 * Dynamically resolves departure cities & pricing strictly from the backend API
 * response (`trip.transport`). Zero hardcoded mock cities or static fallback data.
 */
function citiesForMode(transport: TransportOption[] | undefined, mode: TransportMode): TransportOption[] {
  if (!transport || transport.length === 0) return [];
  return transport.filter((t) => (t.mode || "").toUpperCase() === mode);
}

interface TripGridDetailProps {
  trip?: Trip | null;
  isLoading?: boolean;
  isError?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

/**
 * Dynamically resolves hotel information strictly from the backend API response (`trip.hotels`).
 * Zero hardcoded mock hotel titles or static dummy fallback strings.
 */
function resolveDynamicHotel(
  hotels?: (HotelItem | string)[],
  starRating: string = "4*",
): HotelItem | null {
  if (!hotels || hotels.length === 0) {
    return null;
  }

  // Search for an API hotel record matching the selected star rating
  for (const h of hotels) {
    if (typeof h === "object" && h !== null) {
      const titleLower = (h.title || "").toLowerCase();
      const ratingLower = (h.rating || "").toLowerCase();
      const targetStar = starRating.toLowerCase();
      const targetStarStar = starRating.replace("*", "★").toLowerCase();

      if (
        ratingLower === targetStar ||
        ratingLower === targetStarStar ||
        titleLower.includes(targetStar) ||
        titleLower.includes(targetStarStar)
      ) {
        return h;
      }
    } else if (typeof h === "string") {
      const textLower = h.toLowerCase();
      const targetStar = starRating.toLowerCase();
      const targetStarStar = starRating.replace("*", "★").toLowerCase();

      if (textLower.includes(targetStar) || textLower.includes(targetStarStar)) {
        return {
          title: h,
          location: undefined,
          price: undefined,
          rating: starRating,
        };
      }
    }
  }

  // If no hotel record matched that specific rating, return the first available API hotel record
  const first = hotels[0];
  if (typeof first === "object" && first !== null) {
    return first;
  }
  if (typeof first === "string") {
    return { title: first };
  }

  return null;
}

export function TripGridDetail({
  trip,
  isLoading = false,
  isError = false,
  error = null,
  onRetry,
}: TripGridDetailProps) {
  const navigate = useNavigate();

  // Program scroll bar ref & scroll tracking
  const programScrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [canScrollDown, setCanScrollDown] = useState<boolean>(true);
  const [isAtBottom, setIsAtBottom] = useState<boolean>(false);

  const handleProgramScroll = () => {
    const el = programScrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const maxScroll = scrollHeight - clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      setCanScrollDown(false);
      setIsAtBottom(true);
      return;
    }
    const progress = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
    setScrollProgress(progress);
    setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 15);
    setCanScrollDown(scrollTop + clientHeight < scrollHeight - 15);
  };

  useEffect(() => {
    handleProgramScroll();
  }, [trip]);

  const handleArrowScrollClick = () => {
    const el = programScrollRef.current;
    if (!el) return;
    if (isAtBottom) {
      el.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ top: 220, behavior: "smooth" });
    }
  };

  // Dynamic interactive UI customization states
  const departures = trip?.departures ?? [];
  // No scheduled Tour departure yet? Fall back to the wizard's own
  // start_date/end_date (trip.departureDate/returnDate) instead of the
  // combined "dates" display string, so Departure and Arrival populate
  // independently rather than one showing the whole range and the other
  // staying blank.
  const initialDeparture = departures[0]?.date ?? trip?.departureDate ?? "";
  const initialReturn = departures[0]?.returnDate ?? trip?.returnDate ?? "";

  const [selectedDeparture, setSelectedDeparture] = useState<string>(initialDeparture);
  const [selectedReturn, setSelectedReturn] = useState<string>(initialReturn);
  const [datePickerOpen, setDatePickerOpen] = useState<boolean>(false);

  // Selected star rating ("3*", "4*", "5*")
  const [selectedStar, setSelectedStar] = useState<string>("4*");

  const [transportMode, setTransportMode] = useState<TransportMode>("FLIGHTS");
  const [departureCity, setDepartureCity] = useState<string>("SELECT DEPARTURE CITY");
  const [cityPickerOpen, setCityPickerOpen] = useState<boolean>(false);

  if (isLoading) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[500px] border-2 border-black font-mono bg-white">
        <div className="animate-spin w-8 h-8 border-4 border-black border-t-transparent rounded-full mb-4" />
        <span className="text-xs uppercase tracking-[0.2em] font-bold">Fetching dynamic tour data from API...</span>
      </div>
    );
  }

  if (isError || !trip) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[500px] border-2 border-black font-mono bg-[#FFF5F5]">
        <div className="text-sm font-bold uppercase tracking-[0.15em] text-red-600 mb-2">
          {error ?? "Failed to fetch dynamic trip details from backend API"}
        </div>
        <p className="text-xs text-black/70 mb-4 max-w-md text-center">
          Please verify backend service API availability.
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-widest border border-black hover:bg-neutral-800 transition-colors"
          >
            Retry API Request
          </button>
        )}
      </div>
    );
  }

  // 100% Dynamic Hotel Resolution from Backend API Data
  const dynamicHotel = resolveDynamicHotel(trip.hotels, selectedStar);

  // Dynamic transport options for the selected mode, strictly from the API response
  const selectedModeOptions = citiesForMode(trip.transport, transportMode);
  const selectedTransportOption = selectedModeOptions.find(
    (o) => o.departureCity.toUpperCase() === departureCity
  );

  // Dynamic Program Days directly from API response
  const programDays = trip.program ?? [];

  // Format date helper
  const formatDateDisplay = (iso?: string) => {
    if (!iso) return "SELECT DATE";
    const dateObj = new Date(iso + "T00:00:00");
    if (isNaN(dateObj.getTime())) return iso.toUpperCase();
    return dateObj.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
  };

  // Navigate to book route with customized selections
  const handleProceedToBudget = () => {
    navigate({
      to: "/book/$slug",
      params: { slug: trip.slug },
      search: {
        date: selectedDeparture || undefined,
        tourId: departures.find((d) => d.date === selectedDeparture)?.tourId,
      },
    });
  };

  return (
    <div className="w-full font-mono bg-[#F2F4F7] text-black">
      {/* 3 Main Fixed Proportioned Columns Container */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:h-[580px]">

        {/* COLUMN 1: LEFT - DYNAMIC DESTINATION, HERO IMAGE & CUSTOMIZE BUTTON */}
        <div className="lg:w-[22%] shrink-0 flex flex-col border-2 border-black bg-black h-full overflow-hidden">
          {/* Dynamic Destination Header */}
          <div className="bg-black text-white px-3 py-2.5 text-center border-b-2 border-black shrink-0">
            <h2 className="text-[11px] md:text-xs font-extrabold uppercase tracking-[0.18em] truncate">
              {trip.destination} {trip.country ? `- ${trip.country}` : ""}
            </h2>
          </div>

          {/* Dynamic Destination Cover Image */}
          <div className="relative flex-1 bg-neutral-900 overflow-hidden group min-h-[300px] lg:min-h-0">
            {trip.image ? (
              <img
                src={trip.image}
                alt={trip.destination}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white text-xs uppercase p-4 text-center">
                No hero image returned from API
              </div>
            )}
          </div>

          {/* Customize Pill Button Box */}
          <div className="bg-black p-3 flex justify-center items-center border-t-2 border-black shrink-0">
            <button
              onClick={handleProceedToBudget}
              className="bg-[#FF5A4E] hover:bg-[#E0483E] text-white font-mono font-bold text-[11px] uppercase px-5 py-2 rounded-full border border-black shadow-[2px_2px_0_0_black] transition-transform active:translate-y-0.5"
            >
              customize this trip
            </button>
          </div>
        </div>

        {/* COLUMN 2: CENTER - DYNAMIC PROGRAM / ITINERARY */}
        <div className="lg:w-[44%] flex-1 flex border-2 border-black bg-[#F0F3F7] relative h-full overflow-hidden">
          {/* Vertical Rotated Label */}
          <div className="flex items-center justify-center px-2 py-4 select-none border-r-2 border-black bg-[#E5E9F0] shrink-0">
            <span
              className="font-mono font-extrabold text-xs md:text-sm tracking-[0.25em] uppercase text-black"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              . PROGRAM .
            </span>
          </div>

          {/* Program Content Container with Ref & Scroll Listener */}
          <div className="flex-1 flex flex-col justify-between relative overflow-hidden h-full">
            <div
              ref={programScrollRef}
              onScroll={handleProgramScroll}
              className="p-5 md:p-7 overflow-y-auto flex-1 space-y-6 scroll-smooth scrollbar-thin scrollbar-thumb-black"
            >
              {programDays.length > 0 ? (
                programDays.map((dayItem, index) => {
                  const dayLabel = dayItem.date
                    ? dayItem.date.toLowerCase().includes("day")
                      ? dayItem.date.toLowerCase()
                      : `day ${index + 1}`
                    : `day ${index + 1}`;
                  return (
                    <div key={index} className="flex flex-col items-start space-y-2">
                      {/* Dynamic Day Pill Badge */}
                      <span className="bg-[#FF5A4E] text-white font-mono font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider border border-black/20 shadow-xs">
                        {dayLabel}
                      </span>

                      {/* Dynamic Day Title & Description */}
                      <div className="pt-1">
                        {dayItem.title && (
                          <div className="font-mono text-xs font-bold uppercase tracking-wide text-black mb-1">
                            {dayItem.title}
                          </div>
                        )}
                        <p className="font-mono text-xs md:text-[13px] leading-relaxed text-black/90 tracking-wide font-normal">
                          {dayItem.body || dayItem.title || "No body content for this day."}
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-xs font-mono text-black/60 p-4 uppercase tracking-wider">
                  No itinerary program days returned from API.
                </div>
              )}
            </div>

            {/* DYNAMIC DOWN-SCROLL BAR & INTERACTIVE ARROW */}
            <div className="px-5 pb-3 pt-2 border-t border-black/15 bg-[#F0F3F7]/95 flex items-center justify-between shrink-0">
              {/* Dynamic Scroll Progress Bar Track */}
              <div className="flex items-center space-x-3 flex-1 mr-4">
                <div className="h-1.5 flex-1 bg-black/10 border border-black/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FF5A4E] transition-all duration-150 ease-out"
                    style={{ width: `${scrollProgress}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] font-bold text-black/60 w-8 text-right">
                  {Math.round(scrollProgress)}%
                </span>
              </div>

              {/* Dynamic Clickable Scroll Arrow */}
              <button
                onClick={handleArrowScrollClick}
                aria-label="Scroll itinerary"
                className="w-8 h-8 rounded-full border-2 border-black bg-white hover:bg-[#FF5A4E] hover:text-white flex items-center justify-center transition-all shadow-[2px_2px_0_0_black] active:translate-y-0.5"
              >
                <span className={`text-base font-bold select-none ${canScrollDown ? "animate-bounce" : ""}`}>
                  {isAtBottom ? "↑" : "↓"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* COLUMN 3: RIGHT - DYNAMIC DATES, HOTEL, TRANSPORT & BUDGET */}
        <div className="lg:w-[34%] shrink-0 flex flex-col justify-between h-full">
          <div className="flex flex-col space-y-3 flex-1">

            {/* SUB-CARD 1: DATES */}
            <div className="border-2 border-black bg-white rounded-none flex overflow-hidden shadow-[2px_2px_0_0_black] flex-1">
              {/* Vertical Side Label */}
              <div className="flex items-center justify-center px-2 py-3 select-none border-r-2 border-black bg-[#E5E9F0] shrink-0">
                <span
                  className="font-mono font-extrabold text-[11px] md:text-xs tracking-[0.2em] uppercase text-black"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  . DATES .
                </span>
              </div>

              {/* Inside Dates Content */}
              <div className="flex-1 p-3 md:p-4 grid grid-cols-2 gap-3 items-center">
                {/* Departure */}
                <div className="flex flex-col items-start space-y-2">
                  <span className="bg-[#FF5A4E] text-white font-mono font-bold text-[10px] md:text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                    DEPARTURE
                  </span>
                  <button
                    onClick={() => setDatePickerOpen(!datePickerOpen)}
                    className="font-mono text-xs md:text-sm font-bold uppercase tracking-wider text-black/80 hover:text-black hover:underline text-left"
                  >
                    {formatDateDisplay(selectedDeparture)}
                  </button>
                </div>

                {/* Arrival */}
                <div className="flex flex-col items-start space-y-2">
                  <span className="bg-[#FF5A4E] text-white font-mono font-bold text-[10px] md:text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                    ARRIVAL
                  </span>
                  <button
                    onClick={() => setDatePickerOpen(!datePickerOpen)}
                    className="font-mono text-xs md:text-sm font-bold uppercase tracking-wider text-black/80 hover:text-black hover:underline text-left"
                  >
                    {formatDateDisplay(selectedReturn)}
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic Departure Date Selector Popover */}
            {datePickerOpen && departures.length > 0 && (
              <div className="border-2 border-black bg-white p-3 space-y-2 shadow-[2px_2px_0_0_black]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-black/60">Select Available Departure</div>
                <div className="max-h-36 overflow-y-auto space-y-1">
                  {departures.map((d) => (
                    <button
                      key={d.tourId}
                      onClick={() => {
                        setSelectedDeparture(d.date);
                        if (d.returnDate) setSelectedReturn(d.returnDate);
                        setDatePickerOpen(false);
                      }}
                      className={`w-full text-left px-2 py-1.5 text-xs font-mono font-bold uppercase flex justify-between items-center ${selectedDeparture === d.date ? "bg-[#FF5A4E] text-white" : "hover:bg-neutral-100"
                        }`}
                    >
                      <span>{formatDateDisplay(d.date)}</span>
                      <span className="text-[10px]">{d.availableSlots} spots</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SUB-CARD 2: HOTEL (DYNAMIC BACKEND API DATA ONLY) */}
            <div className="border-2 border-black bg-white rounded-none flex overflow-hidden shadow-[2px_2px_0_0_black] flex-1">
              {/* Vertical Side Label */}
              <div className="flex items-center justify-center px-2 py-3 select-none border-r-2 border-black bg-[#E5E9F0] shrink-0">
                <span
                  className="font-mono font-extrabold text-[11px] md:text-xs tracking-[0.2em] uppercase text-black"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  . HOTEL .
                </span>
              </div>

              {/* Inside Hotel Content */}
              <div className="flex-1 p-3 md:p-4 flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <span className="bg-[#FF5A4E] text-white font-mono font-bold text-[10px] md:text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                    HOTEL ({selectedStar})
                  </span>

                  {/* Rating Selector Buttons */}
                  <div className="flex items-center space-x-1.5 font-mono text-xs md:text-sm font-bold text-black/80">
                    {["3*", "4*", "5*"].map((star) => (
                      <button
                        key={star}
                        onClick={() => setSelectedStar(star)}
                        className={`px-2 py-0.5 rounded border transition-all ${selectedStar === star
                          ? "bg-[#FF5A4E] text-white border-black font-extrabold shadow-xs scale-105"
                          : "bg-neutral-100 hover:bg-neutral-200 border-black/20 text-black/80"
                          }`}
                      >
                        {star}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 100% Dynamic Hotel Details from API */}
                <div className="border-t border-black/10 pt-2 space-y-1">
                  {dynamicHotel ? (
                    <>
                      <div className="font-mono font-bold text-xs uppercase truncate text-black">
                        {dynamicHotel.title}
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-black/70">
                        <span>{dynamicHotel.location ? `📍 ${dynamicHotel.location}` : `📍 ${trip.destination}`}</span>
                        {dynamicHotel.price && (
                          <span className="font-bold text-[#FF5A4E]">{dynamicHotel.price}</span>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-[10px] font-mono text-black/60 uppercase">
                      No hotel details for {selectedStar} tier.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* SUB-CARD 3: TRANSPORT */}
            <div className="border-2 border-black bg-white rounded-none flex overflow-hidden shadow-[2px_2px_0_0_black] flex-1">
              {/* Vertical Side Label */}
              <div className="flex items-center justify-center px-2 py-3 select-none border-r-2 border-black bg-[#E5E9F0] shrink-0">
                <span
                  className="font-mono font-extrabold text-[11px] md:text-xs tracking-[0.2em] uppercase text-black"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  . TRANSPORT .
                </span>
              </div>

              {/* Inside Transport Content — 100% Dynamic from API */}
              <div className="flex-1 p-3 md:p-4 flex flex-col justify-between space-y-2">
                <div className="grid grid-cols-3 gap-2">
                  {(["FLIGHTS", "TRAIN", "CAR"] as TransportMode[]).map((mode) => (
                    <div key={mode} className="flex flex-col items-start space-y-1.5">
                      <button
                        onClick={() => {
                          setTransportMode(mode);
                          const options = citiesForMode(trip?.transport, mode);
                          setDepartureCity(options[0]?.departureCity?.toUpperCase() ?? "SELECT DEPARTURE CITY");
                          setCityPickerOpen(false);
                        }}
                        className={`font-mono font-bold text-[9px] md:text-[11px] px-2.5 py-1 rounded-full uppercase tracking-wider transition-all ${transportMode === mode
                          ? "bg-[#FF5A4E] text-white ring-1 ring-black"
                          : "bg-[#FF5A4E]/80 hover:bg-[#FF5A4E] text-white"
                          }`}
                      >
                        {mode}
                      </button>

                      <button
                        onClick={() => setCityPickerOpen(!cityPickerOpen)}
                        disabled={selectedModeOptions.length === 0}
                        className="font-mono text-[9px] md:text-[11px] font-bold uppercase leading-tight text-black/80 hover:text-black text-left disabled:opacity-40 disabled:cursor-default"
                      >
                        {departureCity}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-black/10 pt-2">
                  {selectedTransportOption ? (
                    selectedTransportOption.price && (
                      <div className="text-[10px] font-mono font-bold text-[#FF5A4E]">{selectedTransportOption.price}</div>
                    )
                  ) : (
                    <div className="text-[10px] font-mono text-black/60 uppercase">
                      No transport details for {transportMode.toLowerCase()}.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Departure City Selection Popover — dynamic cities from trip.transport only */}
            {cityPickerOpen && selectedModeOptions.length > 0 && (
              <div className="border-2 border-black bg-white p-3 space-y-2 shadow-[2px_2px_0_0_black]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-black/60">Select Departure City</div>
                <div className="grid grid-cols-2 gap-1 max-h-36 overflow-y-auto">
                  {selectedModeOptions.map((option) => (
                    <button
                      key={option.departureCity}
                      onClick={() => {
                        setDepartureCity(option.departureCity.toUpperCase());
                        setCityPickerOpen(false);
                      }}
                      className={`text-left px-2 py-1 text-[10px] font-mono font-bold uppercase ${departureCity === option.departureCity.toUpperCase() ? "bg-[#FF5A4E] text-white" : "hover:bg-neutral-100"
                        }`}
                    >
                      {option.departureCity}
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* BOTTOM RIGHT ACTION BAR: ARROW & GET MY BUDGET */}
          <div className="pt-3 flex items-center justify-end space-x-3 shrink-0">
            <span className="text-2xl md:text-3xl font-black text-[#FF5A4E] select-none">→</span>
            <button
              onClick={handleProceedToBudget}
              className="bg-[#FF5A4E] hover:bg-[#E0483E] text-white font-mono font-bold text-xs md:text-sm uppercase px-6 py-2.5 rounded-full border border-black shadow-[2px_2px_0_0_black] transition-transform active:translate-y-0.5 tracking-wide"
            >
              • GET MY BUDGET •
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

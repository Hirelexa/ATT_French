import { useMemo, useState, useRef, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Compass,
  ArrowRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Move,
} from "lucide-react";
import { WorldMap } from "@/components/ui/world-map";
import { useMapHighlight } from "./MapHighlightContext";
import { latLngToMapPercent, snapMapPercentToLandDot, type LatLng } from "@/lib/mapCoordinates";
import type { Trip } from "./TripCard";
import { getTripStatusLabel } from "./TripCard";

const MSG =
  "DARE TO LIVE A DIFFERENT EXPERIENCE · YOU SEE THE WORLD DIFFERENTLY · ARCHITECTURE IS TO BE EXPERIENCED · EXPLORE THE WORLD'S ARCHITECTURE";
const FOOT =
  "· TRIPS DESIGNED BY ARCHITECTS FOR ARCHITECTS · THE WORLD IS NOT JUST TO BE VISITED; IT IS TO BE UNDERSTOOD, LIVED, AND ENVISIONED ·";

type TripWithCoords = Trip & {
  coords: LatLng;
  percent: { x: number; y: number };
  regionGroup: "europe" | "americas" | "asia-me" | "other";
};

// Region bucket is derived from the trip's real destination continent (backend-sourced,
// see Destination.region / crud._trip_continent) — never guessed from trip text.
function categorizeRegion(trip: Trip): "europe" | "americas" | "asia-me" | "other" {
  const continent = (trip.continent ?? "").toLowerCase();
  if (continent.includes("europe")) return "europe";
  if (continent.includes("america")) return "americas";
  if (continent.includes("asia") || continent.includes("middle east") || continent.includes("africa") || continent.includes("oceania")) {
    return "asia-me";
  }
  return "other";
}

export function MapSection({
  trips,
  topMarquee,
  bottomMarquee,
}: {
  trips: Trip[];
  topMarquee?: string;
  bottomMarquee?: string;
}) {
  const { hovered, setHovered } = useMapHighlight();
  const [selectedFilter, setSelectedFilter] = useState<"all" | "open" | "europe" | "americas" | "asia-me">("all");

  // Zoom & Pan state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const hasDraggedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const top = topMarquee || MSG;
  const bottom = bottomMarquee || FOOT;

  // Coordinates come straight from the trip's destination (backend-geocoded, real
  // database columns) — trips without a resolved lat/lng are skipped, never guessed.
  const plottedTrips = useMemo<TripWithCoords[]>(() => {
    const withPercent = trips
      .filter((t) => t.lat != null && t.lng != null)
      .map((t) => {
        const coords: LatLng = { lat: t.lat as number, lng: t.lng as number };
        const percent = latLngToMapPercent(coords.lat, coords.lng);
        const regionGroup = categorizeRegion(t);
        return {
          ...t,
          coords,
          percent,
          regionGroup,
        };
      });

    // Multiple trips at the same destination resolve to the identical lat/lng, which
    // would otherwise stack their pins exactly on top of each other (making them
    // impossible to hover individually). Fan same-coordinate trips out into a tight
    // ring around their shared point so every pin stays distinct and hoverable.
    const groups = new Map<string, TripWithCoords[]>();
    for (const t of withPercent) {
      const key = `${t.percent.x.toFixed(2)},${t.percent.y.toFixed(2)}`;
      const group = groups.get(key);
      if (group) group.push(t);
      else groups.set(key, [t]);
    }
    for (const group of groups.values()) {
      if (group.length < 2) continue;
      const radius = 1.6;
      group.forEach((t, i) => {
        const angle = (2 * Math.PI * i) / group.length;
        const fanned = {
          x: Math.min(98, Math.max(2, t.percent.x + radius * Math.cos(angle))),
          y: Math.min(96, Math.max(4, t.percent.y + radius * Math.sin(angle) * 0.6)),
        };
        // The ring offset above is purely geometric and has no idea where the
        // coastline is, so re-snap each fanned-out point to the nearest real
        // land dot (it can otherwise nudge a correctly-placed pin into the sea).
        t.percent = snapMapPercentToLandDot(fanned.x, fanned.y);
      });
    }
    return withPercent;
  }, [trips]);

  // Counts for filter tabs
  const openCount = useMemo(() => plottedTrips.filter((t) => t.status === "Open").length, [plottedTrips]);
  const europeCount = useMemo(() => plottedTrips.filter((t) => t.regionGroup === "europe").length, [plottedTrips]);
  const americasCount = useMemo(() => plottedTrips.filter((t) => t.regionGroup === "americas").length, [plottedTrips]);
  const asiaCount = useMemo(() => plottedTrips.filter((t) => t.regionGroup === "asia-me").length, [plottedTrips]);

  const isTripMatching = (t: TripWithCoords) => {
    if (selectedFilter === "all") return true;
    if (selectedFilter === "open") return t.status === "Open";
    if (selectedFilter === "europe") return t.regionGroup === "europe";
    if (selectedFilter === "americas") return t.regionGroup === "americas";
    if (selectedFilter === "asia-me") return t.regionGroup === "asia-me";
    return true;
  };

  // Active hovered trip
  const active = hovered ? plottedTrips.find((t) => t.slug === hovered) : null;

  // Helper to clamp pan boundaries based on zoom level
  const clampPan = useCallback((x: number, y: number, currentZoom: number) => {
    if (currentZoom <= 1) return { x: 0, y: 0 };
    const maxX = (currentZoom - 1) * 380;
    const maxY = (currentZoom - 1) * 220;
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  }, []);

  // Zoom In / Out Handlers
  const handleZoomIn = () => {
    setZoom((prev) => {
      const next = Math.min(4, +(prev + 0.5).toFixed(1));
      setPan((currentPan) => clampPan(currentPan.x, currentPan.y, next));
      return next;
    });
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(1, +(prev - 0.5).toFixed(1));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      } else {
        setPan((currentPan) => clampPan(currentPan.x, currentPan.y, next));
      }
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedFilter("all");
  };

  // Region Preset Zoom & Pan
  const handleRegionClick = (region: "all" | "open" | "europe" | "americas" | "asia-me") => {
    setSelectedFilter(region);
    if (region === "all") {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else if (region === "open") {
      setZoom(1.35);
      setPan({ x: -15, y: 25 });
    } else if (region === "europe") {
      setZoom(1.8);
      setPan({ x: -50, y: 90 });
    } else if (region === "americas") {
      setZoom(1.65);
      setPan({ x: 190, y: 30 });
    } else if (region === "asia-me") {
      setZoom(1.7);
      setPan({ x: -210, y: 45 });
    }
  };

  // Mouse Drag Panning
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("a, button, [role='button']")) return;
    setIsDragging(true);
    hasDraggedRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;
    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasDraggedRef.current = true;
    }
    const rawX = dragStartRef.current.panX + deltaX;
    const rawY = dragStartRef.current.panY + deltaY;
    setPan(clampPan(rawX, rawY, zoom));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch Panning
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      hasDraggedRef.current = false;
      dragStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        panX: pan.x,
        panY: pan.y,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - dragStartRef.current.x;
    const deltaY = touch.clientY - dragStartRef.current.y;
    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasDraggedRef.current = true;
    }
    const rawX = dragStartRef.current.panX + deltaX;
    const rawY = dragStartRef.current.panY + deltaY;
    setPan(clampPan(rawX, rawY, zoom));
  };

  // Double-click to zoom in at position
  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button, [role='button']")) return;
    if (zoom < 3) {
      setZoom((z) => Math.min(3.5, +(z + 0.8).toFixed(1)));
    } else {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }
  };

  // Inverse scale factor for pins and card so they stay sharp and perfectly proportioned
  const pinScaleFactor = 1 / Math.pow(zoom, 0.45);
  const cardScaleFactor = 1 / zoom;

  return (
    <section className="border-t border-[var(--ink)] bg-[var(--paper)]">
      {/* Top marquee header */}
      <div className="bg-[var(--paper)] text-[var(--ink)] border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="marquee-track pl-3 md:pl-4 uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          <span>{top} · </span>
          <span aria-hidden>{top} · </span>
        </div>
      </div>

      {/* Interactive Toolbar for quick exploration & Region Zooming */}
      <div className="border-b border-[var(--ink)] bg-[var(--paper)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-extrabold uppercase tracking-wider text-[11px] text-[var(--ink)] mr-1 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-[var(--coral)]" />
            <span>Region Zoom:</span>
          </span>

          <button
            onClick={() => handleRegionClick("all")}
            className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all border ${
              selectedFilter === "all"
                ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                : "bg-white text-[var(--ink)] border-[var(--ink)]/30 hover:border-[var(--ink)]"
            }`}
          >
            All Destinations ({plottedTrips.length})
          </button>

          <button
            onClick={() => handleRegionClick("open")}
            className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all border flex items-center gap-1.5 ${
              selectedFilter === "open"
                ? "bg-[var(--coral)] text-white border-[var(--coral)] shadow-sm"
                : "bg-white text-[var(--coral)] border-[var(--coral)]/50 hover:bg-[var(--coral)]/10"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            Open Tours ({openCount})
          </button>

          <button
            onClick={() => handleRegionClick("europe")}
            className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all border ${
              selectedFilter === "europe"
                ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                : "bg-white text-[var(--ink)] border-[var(--ink)]/30 hover:border-[var(--ink)]"
            }`}
          >
            Europe ({europeCount})
          </button>

          <button
            onClick={() => handleRegionClick("americas")}
            className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all border ${
              selectedFilter === "americas"
                ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                : "bg-white text-[var(--ink)] border-[var(--ink)]/30 hover:border-[var(--ink)]"
            }`}
          >
            Americas ({americasCount})
          </button>

          <button
            onClick={() => handleRegionClick("asia-me")}
            className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all border ${
              selectedFilter === "asia-me"
                ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                : "bg-white text-[var(--ink)] border-[var(--ink)]/30 hover:border-[var(--ink)]"
            }`}
          >
            Asia & Middle East ({asiaCount})
          </button>
        </div>

        {/* Legend */}
        <div className="hidden sm:flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--coral)] ring-2 ring-white shadow-sm inline-block" />
            <span className="text-[var(--ink)]">Open Trip</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-500 ring-2 ring-white shadow-sm inline-block" />
            <span className="text-[var(--muted-foreground)]">Completed</span>
          </span>
        </div>
      </div>

      {/* World Map interactive zoomable viewport container */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        className={`relative w-full border-b border-[var(--ink)] bg-[#faf8f5] overflow-hidden select-none ${
          zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
        }`}
      >
        {/* Transformable Canvas Layer for Zoom & Pan */}
        <div
          style={{
            transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
            transformOrigin: "center center",
            transition: isDragging ? "none" : "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="w-full relative will-change-transform"
        >
          <WorldMap
            dots={[]}
            dotColor="#1f1f23"
            dotRadius={0.34}
            lineColor="#f05d3b"
            className="border-none pointer-events-none"
          >
            {/* Overlay all dynamic orange trip pins */}
            <div className="absolute inset-0 pointer-events-auto">
              {plottedTrips.map((trip) => {
                const isUpcoming = trip.status === "Open";
                const isMatch = isTripMatching(trip);
                const isActive = hovered === trip.slug;

                return (
                  <div
                    key={trip.slug}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                      isMatch ? "opacity-100 z-20" : "opacity-30 z-10 hover:opacity-100"
                    } ${isActive ? "z-40" : ""}`}
                    style={{
                      left: `${trip.percent.x}%`,
                      top: `${trip.percent.y}%`,
                    }}
                  >
                    <div
                      style={{
                        transform: `scale(${pinScaleFactor})`,
                        transformOrigin: "center center",
                        transition: isDragging ? "none" : "transform 0.3s ease-out",
                      }}
                    >
                      {/* Clicking the pin navigates directly to the trip detail page */}
                      <Link
                        to="/trips/$slug"
                        params={{ slug: trip.slug }}
                        onClick={(e) => {
                          if (hasDraggedRef.current) {
                            e.preventDefault();
                            e.stopPropagation();
                          }
                        }}
                        onMouseEnter={() => setHovered(trip.slug)}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered(trip.slug)}
                        onBlur={() => setHovered(null)}
                        aria-label={`View ${trip.destination} trip - ${getTripStatusLabel(trip)} ${trip.month}`}
                        title={`Click to view ${trip.destination}`}
                        className="group relative flex items-center justify-center cursor-pointer outline-none p-3 select-none"
                      >
                        {/* Animated Pulsing Radar Rings */}
                        <span
                          className={`absolute rounded-full transition-all duration-300 pointer-events-none ${
                            isActive
                              ? isUpcoming
                                ? "w-10 h-10 bg-[var(--coral)]/45 animate-ping"
                                : "w-10 h-10 bg-neutral-500/40 animate-ping"
                              : isUpcoming
                              ? "w-6 h-6 bg-[var(--coral)]/25 group-hover:w-8 group-hover:h-8 group-hover:bg-[var(--coral)]/45"
                              : "w-5 h-5 bg-neutral-400/20 group-hover:w-7 group-hover:h-7 group-hover:bg-neutral-400/35"
                          }`}
                        />

                        {/* Central Orange / Gray Pin Dot */}
                        <span
                          className={`relative rounded-full transition-all duration-200 block shadow-md ${
                            isActive
                              ? isUpcoming
                                ? "w-4.5 h-4.5 bg-[var(--coral)] ring-3 ring-[var(--ink)] scale-125 z-30"
                                : "w-4.5 h-4.5 bg-neutral-600 ring-3 ring-[var(--ink)] scale-125 z-30"
                              : isUpcoming
                              ? "w-3.5 h-3.5 bg-[var(--coral)] group-hover:scale-125 ring-2 ring-white"
                              : "w-3 h-3 bg-neutral-500 group-hover:scale-125 ring-2 ring-white"
                          }`}
                        />

                        {/* Quick destination badge on hover or active */}
                        <span
                          className={`absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 bg-[var(--ink)] text-white text-[10px] font-extrabold uppercase tracking-wider rounded shadow-md pointer-events-none transition-all duration-150 z-30 flex items-center gap-1 ${
                            isActive
                              ? "opacity-100 scale-100"
                              : "opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-95"
                          }`}
                        >
                          <span>{trip.destination}</span>
                          <span className={isUpcoming ? "text-[var(--coral)] text-[9px]" : "text-neutral-400 text-[9px]"}>→</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                );
              })}

            </div>
          </WorldMap>
        </div>

        {/* Hover Preview Card (Rendered at root container level for fixed crisp size) */}
        <AnimatePresence>
          {active && (() => {
            // Single source of truth for this card's status wording. Everything
            // below (badge, header pill, colour, CTA, price line) is derived
            // from this one label so the card can never show e.g. "COMPLETED"
            // and "OPEN TRIP" at the same time.
            const statusLabel_ = getTripStatusLabel(active); // "Open" | "On Request" | "Completed" | "Sold out"
            const isCompleted = statusLabel_ === "Completed";
            const isSoldOut = statusLabel_ === "Sold out";
            const isOnRequest = statusLabel_ === "On Request";
            const statusLabel = isCompleted
              ? "COMPLETED"
              : isSoldOut
                ? "SOLD OUT"
                : isOnRequest
                  ? "ON REQUEST"
                  : "OPEN TRIP";
            const statusBg =
              isCompleted || isSoldOut || isOnRequest ? "bg-neutral-900" : "bg-[var(--coral)]";
            const btnLabel = isCompleted || isSoldOut ? "VIEW TRIP" : isOnRequest ? "ENQUIRE" : "BOOK TRIP";

            const width = containerRef.current?.clientWidth || 800;
            const height = containerRef.current?.clientHeight || 500;
            const pinX = (active.percent.x / 100) * width;
            const pinY = (active.percent.y / 100) * height;
            const centerX = width / 2;
            const centerY = height / 2;
            const screenX = centerX + (pinX - centerX) * zoom + pan.x;
            const screenY = centerY + (pinY - centerY) * zoom + pan.y;

            const cardWidth = 270;
            const cardHeight = 310;
            let left = screenX + 16;
            if (left + cardWidth > width - 16) {
              left = screenX - cardWidth - 16;
            }
            left = Math.max(16, Math.min(left, width - cardWidth - 16));
            let top = screenY - 60;
            if (top + cardHeight > height - 16) {
              top = height - cardHeight - 16;
            }
            top = Math.max(16, top);

            return (
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute z-50 w-64 sm:w-72 border border-[var(--ink)] bg-[var(--paper)] shadow-[8px_8px_0_0_var(--ink)] pointer-events-auto cursor-pointer"
                style={{
                  left: `${left}px`,
                  top: `${top}px`,
                }}
                onMouseEnter={() => setHovered(active.slug)}
                onMouseLeave={() => setHovered(null)}
              >
                <Link
                  to="/trips/$slug"
                  params={{ slug: active.slug }}
                  className="block group outline-none"
                >
                  <div
                    className={`flex items-center justify-between px-3 py-1.5 text-[10px] tracking-[0.22em] uppercase font-extrabold text-white ${statusBg}`}
                  >
                    <span>{statusLabel}</span>
                    <div className="flex items-center gap-1">
                      <span>{active.month}</span>
                      <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>

                  <div className="aspect-[16/10] overflow-hidden border-b border-[var(--ink)] bg-neutral-100 relative">
                    <img
                      src={active.image}
                      alt={active.destination}
                      width={400}
                      height={250}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                        isCompleted ? "grayscale filter contrast-125" : ""
                      }`}
                    />
                    {isCompleted && (
                      <span className="absolute top-2 left-2 z-20 bg-black text-white text-[10px] font-extrabold uppercase px-2 py-0.5 tracking-wider shadow-md">
                        COMPLETED!
                      </span>
                    )}
                  </div>

                  <div className="p-3 bg-[var(--paper)]">
                    <div className="text-[13px] sm:text-sm uppercase font-extrabold tracking-[0.04em] text-[var(--ink)] leading-snug group-hover:text-[var(--coral)] transition-colors">
                      {active.destination}
                    </div>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-[var(--muted-foreground)] mt-1 font-bold">
                      {active.dates}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-[var(--ink)]/15 flex items-center justify-between">
                      {active.price && active.price !== "On request" ? (
                        <div className="text-[11px] font-extrabold text-[var(--coral)]">
                          <span>PRICE: {active.price}</span>
                        </div>
                      ) : (
                        <div className="text-[10px] font-bold uppercase text-[var(--muted-foreground)]">
                          {/* "Price on request" — never "Dates on request" here: this
                              row is the price slot, and the trip may well have fixed
                              dates shown just above it. */}
                          Price on request
                        </div>
                      )}

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[var(--ink)] text-white text-[10px] font-extrabold uppercase tracking-wider group-hover:bg-[var(--coral)] transition-colors shadow-sm">
                        <span>{btnLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })()}
        </AnimatePresence>

        {/* Floating Zoom & Pan Controls Widget */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-30 bg-white/95 backdrop-blur-sm border border-[var(--ink)] p-1 shadow-[3px_3px_0_0_var(--ink)]">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 1}
            title="Zoom Out"
            className="p-1.5 text-[var(--ink)] hover:bg-[var(--paper)] active:bg-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="text-[10px] font-extrabold px-1.5 text-[var(--ink)] min-w-[38px] text-center select-none font-mono">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 4}
            title="Zoom In"
            className="p-1.5 text-[var(--ink)] hover:bg-[var(--paper)] active:bg-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          {zoom > 1 && (
            <button
              type="button"
              onClick={handleResetZoom}
              title="Reset View (100%)"
              className="p-1.5 text-[var(--coral)] hover:bg-[var(--coral)]/10 active:bg-[var(--coral)]/20 transition-colors ml-0.5 border-l border-[var(--ink)]/20 pl-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dynamic Pan Navigation Hint when Zoomed */}
        {zoom > 1 && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm border border-[var(--ink)] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--ink)] shadow-[2px_2px_0_0_var(--ink)] flex items-center gap-1.5 pointer-events-none select-none z-30">
            <Move className="w-3 h-3 text-[var(--coral)] animate-pulse" />
            <span>Click & Drag to Pan Map</span>
          </div>
        )}
      </div>

      {/* Bottom marquee footer */}
      <div className="bg-[var(--paper)] text-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="marquee-track pl-3 md:pl-4 uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          <span>{bottom} </span>
          <span aria-hidden>{bottom} </span>
        </div>
      </div>
    </section>
  );
}
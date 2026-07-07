import { useEffect, useRef, useState } from "react";
import { TRIPS } from "@/data/trips";
import worldMap from "@/assets/dotted-world-map.png";

const MARKERS = [
  { slug: "barcelona",  x: 49, y: 40, next: true  },
  { slug: "porto",      x: 46, y: 42, next: true  },
  { slug: "copenhagen", x: 52, y: 30, next: true  },
  { slug: "marrakech",  x: 47, y: 46, next: false },
  { slug: "tokyo",      x: 84, y: 42, next: true  },
  { slug: "chicago",    x: 22, y: 40, next: false },
  { slug: "brasilia",   x: 32, y: 68, next: true  },
  { slug: "mexico",     x: 19, y: 50, next: false },
];

const MSG =
  "EXPLORE THE WORLD'S ARCHITECTURE · DARE TO LIVE A DIFFERENT EXPERIENCE · YOU SEE THE WORLD DIFFERENTLY · ARCHITECTURE IS TO BE EXPERIENCED";
const FOOT =
  "· TRIPS DESIGNED BY ARCHITECTS FOR ARCHITECTS · THE WORLD IS NOT JUST TO BE VISITED; IT IS TO BE UNDERSTOOD, LIVED, AND ENVISIONED ·";

export function MapSection() {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const current = pinned ?? hover;
  const active = current ? TRIPS.find((t) => t.slug === current) : null;
  const activeMarker = current ? MARKERS.find((m) => m.slug === current) : null;
  const markerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const popupRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const closePinned = () => {
    const slug = pinned;
    setPinned(null);
    if (slug) {
      requestAnimationFrame(() => markerRefs.current[slug]?.focus());
    }
  };

  useEffect(() => {
    if (!pinned) return;
    const onDocClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (!el.closest("[data-map-marker]") && !el.closest("[data-map-popup]")) {
        closePinned();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePinned();
        return;
      }
      if (e.key === "Tab" && popupRef.current) {
        const focusables = popupRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;
        if (!popupRef.current.contains(activeEl)) {
          e.preventDefault();
          first.focus();
          return;
        }
        if (e.shiftKey && activeEl === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => closeBtnRef.current?.focus());
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
     
  }, [pinned]);

  return (
    <section className="border-t border-[var(--ink)]">
      <div className="bg-[var(--paper)] text-[var(--ink)] border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="pl-3 md:pl-4 whitespace-nowrap uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          {MSG} · {MSG}
        </div>
      </div>

      <div
        className="relative w-full aspect-[16/8] md:aspect-[16/7] bg-[var(--paper)] border-b border-[var(--ink)] bg-no-repeat bg-center bg-contain"
        style={{ backgroundImage: `url(${worldMap})` }}
      >
        {MARKERS.map((m) => {
          const trip = TRIPS.find((t) => t.slug === m.slug)!;
          const isActive = current === m.slug;
          const popupId = `map-popup-${m.slug}`;
          return (
            <button
              key={m.slug}
              ref={(el) => { markerRefs.current[m.slug] = el; }}
              data-map-marker
              type="button"
              onMouseEnter={() => setHover(m.slug)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(m.slug)}
              onBlur={() => setHover(null)}
              onClick={(e) => {
                e.stopPropagation();
                setPinned((p) => (p === m.slug ? null : m.slug));
              }}
              aria-label={`${trip.destination}, ${trip.country}. ${trip.month} ${trip.dates}. ${m.next ? "Upcoming trip" : "Past trip"}. Press Enter to ${pinned === m.slug ? "close" : "open"} details.`}
              aria-pressed={pinned === m.slug}
              aria-haspopup="dialog"
              aria-expanded={pinned === m.slug}
              aria-controls={pinned === m.slug ? popupId : undefined}
              className={
                "absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 md:w-7 md:h-7 rounded-full transition-transform duration-200 hover:scale-125 focus:scale-125 outline-none ring-offset-2 ring-offset-[var(--paper)] " +
                (m.next ? "bg-[var(--coral)]" : "bg-neutral-500") +
                (isActive ? " scale-125 ring-2 ring-[var(--ink)]" : "")
              }
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
            />
          );
        })}


        {active && activeMarker && (
          <div
            ref={popupRef}
            data-map-popup
            id={`map-popup-${activeMarker.slug}`}
            role={pinned ? "dialog" : "tooltip"}
            aria-modal={pinned ? "false" : undefined}
            aria-label={`${active.destination} trip details`}
            className="absolute z-10 w-56 border border-[var(--ink)] bg-[var(--paper)] shadow-[6px_6px_0_0_var(--ink)]"
            style={{
              left: `min(calc(${activeMarker.x}% + 16px), calc(100% - 240px))`,
              top:  `min(calc(${activeMarker.y}% + 16px), calc(100% - 220px))`,
            }}
          >
            <div className="aspect-[4/3] overflow-hidden border-b border-[var(--ink)]">
              <img src={active.image} alt="" width={400} height={300} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 relative">
              <div className="text-sm uppercase font-bold tracking-[0.05em]">{active.destination}</div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
                {active.month} · {active.dates}
              </div>
              <div className="text-[11px] font-semibold mt-1">{active.price}</div>
              {pinned === activeMarker.slug && (
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label={`Close ${active.destination} details`}
                  onClick={(e) => { e.stopPropagation(); closePinned(); }}
                  className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] text-xs leading-none"
                ><span aria-hidden="true">×</span></button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="bg-[var(--paper)] text-[var(--ink)] h-[48px] md:h-[56px] flex items-center overflow-hidden">
        <div className="pl-3 md:pl-4 whitespace-nowrap uppercase font-extrabold text-[15px] md:text-[21px] tracking-[-0.02em] leading-none">
          {FOOT} {FOOT}
        </div>
      </div>
    </section>
  );
}
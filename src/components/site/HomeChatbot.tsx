import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { fetchTrip } from "@/lib/api";
import type { Trip, HotelItem, TripPackage } from "./TripCard";

// A client-side assistant for the trips site. It answers from the same trip
// data the site already uses: the list loaded on the home page for catalogue-
// wide questions ("how many trips", "cheapest", "trips in October"), and the
// per-trip detail endpoint (fetchTrip) — lazily, on demand, cached — for
// itinerary / included / hotels / pricing / booking questions about one trip.
// No AI backend, no duplicated data.

type BotLink = { label: string; href: string };
type ChatMessage = { role: "user" | "bot"; text: string; links?: BotLink[] };

const MONTH_NAMES = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

// Common ways people refer to a destination -> a slug fragment to match on.
const ALIASES: Record<string, string> = {
  japan: "japan",
  tokyo: "japan",
  kyoto: "japan",
  chicago: "chicago",
  "new york": "new-york",
  usa: "chicago",
  "united states": "chicago",
  france: "france",
  paris: "paris",
  nice: "france",
  "south of france": "south-france",
  brazil: "brazil",
  niemeyer: "niemeyer",
  inhotim: "brazil",
  spain: "spain",
  barcelona: "barcelona",
  andalusia: "andalusia",
  gaudi: "barcelona",
  morocco: "morocc",
  marrakech: "morocc",
  casablanca: "morocc",
  rabat: "morocc",
  finland: "helsinki",
  helsinki: "helsinki",
  aalto: "aalto",
  argentina: "argentina",
  uruguay: "uruguay",
  norway: "oslo",
  oslo: "oslo",
};

function norm(s: string): string {
  return s.toLowerCase().trim();
}
function words(s: string): string[] {
  return norm(s)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);
}
function isScheduled(trip: Trip): boolean {
  if (trip.status === "Completed") return false;
  return (trip.departures?.length ?? 0) > 0 || Boolean(trip.departureDate);
}
function nextDepartureTime(trip: Trip): number | null {
  const dates: number[] = [];
  for (const d of trip.departures ?? []) {
    const t = new Date(d.date).getTime();
    if (!Number.isNaN(t)) dates.push(t);
  }
  if (trip.departureDate) {
    const t = new Date(trip.departureDate).getTime();
    if (!Number.isNaN(t)) dates.push(t);
  }
  const future = dates.filter((t) => t >= Date.now() - 86_400_000).sort((a, b) => a - b);
  return future[0] ?? (dates.length ? Math.min(...dates) : null);
}
function priceNumber(trip: Trip): number | null {
  if (!trip.price) return null;
  const m = trip.price.replace(/[, ]/g, "").match(/(\d+(\.\d+)?)/);
  return m ? Number(m[1]) : null;
}
function hasPrice(trip: Trip): boolean {
  return Boolean(trip.price) && !/on request/i.test(trip.price);
}
function tripSummaryLine(trip: Trip): string {
  const tail: string[] = [];
  if (trip.dates && trip.dates !== "Dates on request") tail.push(trip.dates);
  else if (trip.month && trip.month !== "-") tail.push(trip.month);
  if (hasPrice(trip)) tail.push(trip.price);
  const country =
    trip.country && !trip.destination.toLowerCase().includes(trip.country.toLowerCase())
      ? ` (${trip.country})`
      : "";
  return `• ${trip.destination}${country}${tail.length ? " — " + tail.join(", ") : ""}`;
}
function hotelLine(h: HotelItem | string): string {
  if (typeof h === "string") return h;
  return [h.title, h.location, h.rating].filter(Boolean).join(" · ");
}
function packageLine(p: TripPackage): string {
  const price = p.price ? `${p.currency || "EUR"} ${p.price}` : "price on request";
  return `• ${p.name || "Package"} — ${price}${p.type ? ` (${p.type})` : ""}`;
}
function clip(s: string, n = 320): string {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t;
}

// Best-effort resolve a trip the user is asking about, from free text.
function matchTrip(q: string, trips: Trip[]): Trip | undefined {
  const nq = norm(q);

  // alias phrases first (longest phrase wins)
  const aliasHit = Object.keys(ALIASES)
    .filter((k) => nq.includes(k))
    .sort((a, b) => b.length - a.length)[0];
  if (aliasHit) {
    const frag = ALIASES[aliasHit];
    const byAlias = trips.find((t) =>
      `${t.slug} ${t.destination} ${t.country}`.toLowerCase().includes(frag),
    );
    if (byAlias) return byAlias;
  }

  const qWords = words(q);
  let best: { trip: Trip; score: number } | undefined;
  for (const t of trips) {
    const hay =
      `${t.destination} ${t.country} ${t.continent ?? ""} ${t.slug.replace(/-/g, " ")}`.toLowerCase();
    let score = 0;
    if (nq.includes(t.destination.toLowerCase())) score += 5;
    for (const w of qWords) if (hay.includes(w)) score += 1;
    if (score > (best?.score ?? 0)) best = { trip: t, score };
  }
  return best && best.score >= 2 ? best.trip : undefined;
}

const FOLLOW_UP =
  /\b(it|its|it's|that|this|the trip|them|there)\b|^(what|how|when|where|price|cost|book|itinerary|included|hotels?|duration|days|dates?)\b/;

type Ctx = { lastSlug?: string; lastName?: string };

async function respond(
  raw: string,
  trips: Trip[],
  ctx: Ctx,
  getDetail: (slug: string, fallback: Trip) => Promise<Trip>,
): Promise<ChatMessage> {
  const q = norm(raw);
  const scheduled = trips.filter(isScheduled);
  const bot = (text: string, links?: BotLink[]): ChatMessage => ({ role: "bot", text, links });

  if (!q) return bot("Ask me about destinations, dates, prices, itineraries or how to book.");

  // greetings / thanks / help
  if (/^(hi|hello|hey|hola|yo|good (morning|afternoon|evening))\b/.test(q) && q.length < 24) {
    return bot(
      `Hi! I can help you explore our architecture trips — ${scheduled.length} have scheduled departures right now.\n` +
        `Try: "trips in October", "cheapest trip", "tell me about Chicago", "what's included?", or "how do I book?"`,
    );
  }
  if (/^(thanks|thank you|thx|cheers|great|perfect|nice)\b/.test(q)) {
    return bot("You're welcome! Anything else about the trips?");
  }
  if (/what can you do|help|how does this work|commands?/.test(q)) {
    return bot(
      "I answer from live trip data. You can ask me:\n" +
        "• Which trips are scheduled / in a given month\n" +
        "• Cheapest / most expensive trip\n" +
        "• Next / upcoming departures\n" +
        "• About a specific trip: itinerary, what's included, hotels, price, duration, availability\n" +
        "• How to book a trip",
    );
  }

  // Resolve which trip we're talking about (explicit mention, else conversation context).
  let trip = matchTrip(q, trips);
  const isFollowUp = !trip && !!ctx.lastSlug && FOLLOW_UP.test(q);
  if (isFollowUp) trip = trips.find((t) => t.slug === ctx.lastSlug);

  if (trip) {
    ctx.lastSlug = trip.slug;
    ctx.lastName = trip.destination;
    const detail = await getDetail(trip.slug, trip);
    const links: BotLink[] = [
      { label: `Open ${detail.destination} page`, href: `/trips/${detail.slug}` },
    ];
    if (isScheduled(detail) || hasPrice(detail)) {
      links.push({ label: "Book this trip", href: `/book/${detail.slug}` });
    }

    if (/itinerar|program|schedule|day.?by.?day|what will we do|plan/.test(q)) {
      const prog = detail.program ?? [];
      if (!prog.length)
        return bot(
          `I don't have a day-by-day itinerary for ${detail.destination} yet — the trip page has the latest.`,
          links,
        );
      const body = prog
        .slice(0, 10)
        .map((d, i) => `${d.date || `Day ${i + 1}`} — ${clip(d.title || d.body || "", 90)}`)
        .join("\n");
      return bot(
        `Itinerary for ${detail.destination}:\n${body}${prog.length > 10 ? `\n…and ${prog.length - 10} more days` : ""}`,
        links,
      );
    }
    if (/(what('?s| is)? )?includ|cover(ed)?|do i get/.test(q) && !/not includ|exclud/.test(q)) {
      const inc = detail.included ?? [];
      return bot(
        inc.length
          ? `Included in ${detail.destination}:\n${inc.map((x) => `• ${x}`).join("\n")}`
          : `The trip page lists what's included for ${detail.destination}.`,
        links,
      );
    }
    if (/not includ|exclud|not cover/.test(q)) {
      const ex = detail.notIncluded ?? [];
      return bot(
        ex.length
          ? `Not included in ${detail.destination}:\n${ex.map((x) => `• ${x}`).join("\n")}`
          : `See the trip page for exclusions on ${detail.destination}.`,
        links,
      );
    }
    if (/hotel|accommodat|where.*stay|lodging|room/.test(q)) {
      const h = detail.hotels ?? [];
      return bot(
        h.length
          ? `Hotels for ${detail.destination}:\n${h.map((x) => `• ${hotelLine(x)}`).join("\n")}`
          : `Accommodation details for ${detail.destination} are on the trip page.`,
        links,
      );
    }
    if (/highlight|what will i see|what will we see|main sights|architect/.test(q)) {
      const hl = detail.highlights ?? [];
      return bot(
        hl.length
          ? `Highlights of ${detail.destination}:\n${hl.map((x) => `• ${x}`).join("\n")}`
          : `The ${detail.destination} page covers the highlights in detail.`,
        links,
      );
    }
    if (/price|cost|how much|fee|package|deposit/.test(q)) {
      const pk = detail.packages ?? [];
      if (pk.length)
        return bot(`Pricing for ${detail.destination}:\n${pk.map(packageLine).join("\n")}`, links);
      return bot(
        `${detail.destination}: ${hasPrice(detail) ? detail.price : "price on request"}${detail.dates && detail.dates !== "Dates on request" ? ` · ${detail.dates}` : ""}`,
        links,
      );
    }
    if (/how long|duration|how many days|number of days/.test(q)) {
      return bot(
        detail.duration
          ? `${detail.destination} is ${detail.duration}.`
          : `Duration for ${detail.destination} is on the trip page.`,
        links,
      );
    }
    if (/when|date|departure|next depart|start/.test(q)) {
      const deps = detail.departures ?? [];
      if (deps.length) {
        const rows = deps
          .slice(0, 6)
          .map(
            (d) =>
              `• ${new Date(d.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}${d.availableSlots ? ` — ${d.availableSlots} places` : ""}`,
          )
          .join("\n");
        return bot(`Departures for ${detail.destination}:\n${rows}`, links);
      }
      return bot(
        `${detail.destination}: ${detail.dates && detail.dates !== "Dates on request" ? detail.dates : "dates on request — contact us and we'll tell you when new dates open."}`,
        links,
      );
    }
    if (/availab|spot|seat|slot|place left|sold out|full/.test(q)) {
      const slots = (detail.departures ?? []).reduce((s, d) => s + (d.availableSlots || 0), 0);
      return bot(
        slots > 0
          ? `${detail.destination} has about ${slots} place${slots === 1 ? "" : "s"} across its scheduled departures.`
          : `No open places listed for ${detail.destination} right now — contact us to check.`,
        links,
      );
    }
    if (/book|reserve|sign up|join|how do i (get|sign)/.test(q)) {
      return bot(
        `To book ${detail.destination}, open its page and use "Book". You can also reach us from the Contact page for help.`,
        links,
      );
    }
    if (/group size|how many people|travellers?|travelers?|solo|alone/.test(q)) {
      return bot(
        detail.participants
          ? `${detail.destination}: ${detail.participants}.`
          : `Group size for ${detail.destination} is shown on the trip page.`,
        links,
      );
    }

    // Generic "tell me about X"
    const facts: string[] = [`${detail.destination}${detail.country ? `, ${detail.country}` : ""}`];
    if (detail.dates && detail.dates !== "Dates on request") facts.push(`Dates: ${detail.dates}`);
    if (detail.duration) facts.push(`Duration: ${detail.duration}`);
    if (hasPrice(detail)) facts.push(`Price: ${detail.price}`);
    if (detail.status) facts.push(`Status: ${detail.status}`);
    const intro = detail.intro ? `\n\n${clip(detail.intro, 300)}` : "";
    return bot(
      `${facts.join("\n")}${intro}\n\nAsk me about its itinerary, hotels, what's included, or how to book.`,
      links,
    );
  }

  // ---- catalogue-wide questions ----
  if (/how many|number of|count/.test(q) && /trip|tour|depart/.test(q)) {
    return bot(
      `There ${scheduled.length === 1 ? "is 1 trip" : `are ${scheduled.length} trips`} with scheduled departures, out of ${trips.length} in the catalogue.`,
    );
  }

  const month = MONTH_NAMES.find((m) => q.includes(m));
  if (month) {
    const idx = MONTH_NAMES.indexOf(month);
    const cap = month[0].toUpperCase() + month.slice(1);
    const matches = scheduled.filter((t) => {
      const ds = [...(t.departures ?? []).map((d) => d.date), t.departureDate].filter(
        Boolean,
      ) as string[];
      return (
        ds.some((d) => new Date(d).getUTCMonth() === idx) ||
        (t.month || "").toLowerCase().includes(month)
      );
    });
    return matches.length
      ? bot(`Trips departing in ${cap}:\n${matches.map(tripSummaryLine).join("\n")}`)
      : bot(`I don't see any scheduled departures in ${cap} right now.`);
  }

  if (/cheap|least expensive|lowest price|budget|affordab/.test(q)) {
    const priced = scheduled
      .filter((t) => priceNumber(t) != null)
      .sort((a, b) => priceNumber(a)! - priceNumber(b)!);
    return priced.length
      ? bot(
          `Most affordable scheduled trips:\n${priced.slice(0, 4).map(tripSummaryLine).join("\n")}`,
        )
      : bot("None of the scheduled trips have a fixed price listed yet — contact us for a quote.");
  }
  if (/expensive|highest price|premium|luxury|priciest/.test(q)) {
    const priced = scheduled
      .filter((t) => priceNumber(t) != null)
      .sort((a, b) => priceNumber(b)! - priceNumber(a)!);
    return priced.length
      ? bot(
          `Highest-priced scheduled trips:\n${priced.slice(0, 4).map(tripSummaryLine).join("\n")}`,
        )
      : bot("None of the scheduled trips have a fixed price listed yet — contact us for a quote.");
  }

  if (/availab|spot|seat|slot|place left|sold out|full/.test(q)) {
    const rows = scheduled.map((t) => {
      const slots = (t.departures ?? []).reduce((s, d) => s + (d.availableSlots || 0), 0);
      return `• ${t.destination}: ${slots > 0 ? `${slots} place${slots === 1 ? "" : "s"}` : "check availability"}`;
    });
    return rows.length
      ? bot(`Availability across scheduled trips:\n${rows.join("\n")}`)
      : bot("No scheduled departures at the moment.");
  }

  if (/next|upcoming|soon|soonest|when.*(next|leav|go)/.test(q)) {
    const sorted = scheduled
      .map((t) => ({ t, when: nextDepartureTime(t) }))
      .filter((x) => x.when != null)
      .sort((a, b) => a.when! - b.when!);
    return sorted.length
      ? bot(
          `Next departures:\n${sorted
            .slice(0, 5)
            .map(({ t }) => tripSummaryLine(t))
            .join("\n")}`,
        )
      : bot(
          "There are no dated departures scheduled yet. Contact us and we'll notify you when new dates open.",
        );
  }

  if (/list|show me|all trips?|what trips?|which trips?|destinations?|where can/.test(q)) {
    return scheduled.length
      ? bot(
          `Scheduled architecture trips:\n${scheduled.map(tripSummaryLine).join("\n")}\n\nAsk me about any one of them for the itinerary, price or how to book.`,
        )
      : bot("No trips have scheduled departures right now — contact us for what's coming up.");
  }

  if (/book|reserve|how do i (book|pay|sign up)/.test(q)) {
    return bot(
      'Open the trip you want and use the "Book" button on its page. Need help choosing? Tell me a destination or month.',
    );
  }

  // last resort — still useful
  return bot(
    "I'm not sure I got that. I can help with:\n" +
      '• "Which trips are scheduled?" / "Trips in November"\n' +
      '• "Cheapest trip" / "Next departures"\n' +
      '• "Tell me about Brazil" / "What\'s included?" / "How do I book?"\n' +
      (scheduled.length
        ? `\nRight now: ${scheduled
            .slice(0, 4)
            .map((t) => t.destination)
            .join(", ")}${scheduled.length > 4 ? "…" : ""}`
        : ""),
  );
}

const CHATBOT_CSS = `
.atc-chat, .atc-chat * { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
/* The whole site renders at html{zoom:0.75}; bump the assistant back up so its text is comfortably readable. */
.atc-chat { zoom: 1.18; }
.atc-scroll { scrollbar-width: thin; scrollbar-color: rgba(0,0,0,.22) transparent; }
.atc-scroll::-webkit-scrollbar { width: 7px; height: 7px; }
.atc-scroll::-webkit-scrollbar-thumb { background: rgba(0,0,0,.2); border-radius: 999px; }
.atc-scroll::-webkit-scrollbar-track { background: transparent; }
.atc-dot { display:inline-block; width:6px; height:6px; border-radius:999px; background: var(--ink); animation: atc-bounce 1s infinite ease-in-out; }
@keyframes atc-bounce { 0%,80%,100% { transform: translateY(0); opacity:.25 } 40% { transform: translateY(-4px); opacity:.7 } }
`;

export function HomeChatbot({ trips }: { trips: Trip[] }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      text: "Hi! I'm the Artchitectours trip assistant. Ask me about destinations, departure months, prices, itineraries or how to book.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<Ctx>({});
  const detailCache = useRef<Map<string, Trip>>(new Map());
  const safeTrips = useMemo(() => trips ?? [], [trips]);

  useEffect(() => {
    if (open && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open, busy]);

  const getDetail = async (slug: string, fallback: Trip): Promise<Trip> => {
    if (detailCache.current.has(slug)) return detailCache.current.get(slug)!;
    try {
      const full = await fetchTrip(slug);
      const merged = full ? { ...fallback, ...full } : fallback;
      detailCache.current.set(slug, merged);
      return merged;
    } catch {
      return fallback;
    }
  };

  const ask = async (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setBusy(true);
    try {
      const reply = await respond(text, safeTrips, ctxRef.current, getDetail);
      setMessages((m) => [...m, reply]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "bot", text: "Something went wrong reading the trip data. Please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const suggestions = ctxRef.current.lastName
    ? [
        `Itinerary for ${ctxRef.current.lastName}`,
        "What's included?",
        "How much is it?",
        "How do I book?",
      ]
    : ["Which trips are scheduled?", "Cheapest trip", "Next departures", "Trips in October"];

  return (
    <>
      <style>{CHATBOT_CSS}</style>

      {!open && (
        <button
          type="button"
          aria-label="Open trip assistant"
          onClick={() => setOpen(true)}
          className="atc-chat fixed bottom-[6.5rem] right-4 md:right-6 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-[var(--coral)] text-white shadow-[4px_4px_0_0_var(--ink)] ring-2 ring-[var(--paper)] transition hover:-translate-y-0.5 active:translate-y-0"
        >
          <MessageCircle className="h-7 w-7" />
        </button>
      )}

      {open && (
        <div className="atc-chat fixed bottom-[5.5rem] right-3 md:right-5 z-[60] flex h-[min(38rem,calc(100vh-11rem))] w-[min(28rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-[var(--ink)] bg-[var(--paper)] shadow-[6px_6px_0_0_var(--ink)]">
          <header className="flex items-center gap-3 bg-[var(--ink)] px-5 py-4 text-[var(--paper)]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--coral)] text-white">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[17px] font-bold uppercase tracking-[0.12em]">Trip Assistant</p>
              <p className="truncate text-[13px] tracking-[0.02em] text-[var(--paper)]/60">
                {safeTrips.filter(isScheduled).length} scheduled trips · ask me anything
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[var(--paper)]/70 transition hover:bg-white/10 hover:text-[var(--paper)]"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div
            ref={scrollRef}
            className="atc-scroll flex-1 space-y-4 overflow-y-auto bg-[oklch(0.975_0.004_90)] px-4 py-5"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={"flex flex-col " + (m.role === "user" ? "items-end" : "items-start")}
              >
                <span
                  className={
                    "max-w-[85%] whitespace-pre-line px-4 py-3 text-[15.5px] leading-relaxed shadow-sm " +
                    (m.role === "user"
                      ? "rounded-2xl rounded-br-md bg-[var(--ink)] text-[var(--paper)]"
                      : "rounded-2xl rounded-bl-md border border-[var(--ink)]/12 bg-[var(--paper)] text-[var(--ink)]")
                  }
                >
                  {m.text}
                </span>
                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-col gap-1.5">
                    {m.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--coral)] underline decoration-1 underline-offset-2 hover:opacity-80"
                      >
                        {l.label} <span aria-hidden>↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div className="flex w-fit items-center gap-2 rounded-2xl rounded-bl-md border border-[var(--ink)]/12 bg-[var(--paper)] px-4 py-4 shadow-sm">
                <span className="atc-dot" />
                <span className="atc-dot" style={{ animationDelay: "0.15s" }} />
                <span className="atc-dot" style={{ animationDelay: "0.3s" }} />
              </div>
            )}
          </div>

          <div className="atc-scroll flex gap-2 overflow-x-auto border-t border-[var(--ink)]/10 px-4 py-3">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                disabled={busy}
                className="shrink-0 whitespace-nowrap rounded-full border border-[var(--ink)]/25 px-4 py-1.5 text-[13.5px] text-[var(--ink)]/75 transition hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] disabled:opacity-40"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            className="flex items-center gap-2.5 border-t border-[var(--ink)]/10 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about trips…"
              className="min-w-0 flex-1 rounded-full border border-[var(--ink)]/25 bg-[var(--paper)] px-4 py-3 text-[15.5px] text-[var(--ink)] outline-none transition focus:border-[var(--ink)]"
            />
            <button
              type="submit"
              aria-label="Send"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--coral)] text-white transition hover:opacity-90 disabled:opacity-40"
              disabled={!input.trim() || busy}
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

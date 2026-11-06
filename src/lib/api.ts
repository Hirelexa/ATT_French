import type { Trip, TripPackage, TripAddon } from "@/components/site/TripCard";
import { latLngToMapPercent } from "@/lib/mapCoordinates";
import { TRIPS } from "@/data/trips";
import { createServerFn } from "@tanstack/react-start";

if (typeof process !== "undefined" && process.env) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}

// Trip listing/detail + bookings live in we_travel_service, mounted under /we-travel by main.py.
const WE_TRAVEL_API_BASE_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/public`
    : "http://localhost:8000/we-travel/api/v1/public");
// site-stats isn't a "public" sub-route like tours/destinations — it's mounted at
// we_travel_service's /api/v1/site-stats root, so strip the "/public" suffix.
const WE_TRAVEL_API_ROOT_URL = WE_TRAVEL_API_BASE_URL.replace(/\/public$/, "");
// Inquiries/newsletter have no equivalent route in we_travel_service yet, so they still go
// to trip-service, which already implements them.
const TRIP_SERVICE_API_BASE_URL =
  import.meta.env.VITE_TRIP_SERVICE_API_URL ??
  import.meta.env.VITE_TRIP_API_BASE_URL ??
  "http://localhost:8007/api/v1/trip";
// Brevo-clone marketing/CRM service — additive contact capture only, never blocks
// or changes the existing inquiry/newsletter flows above.
const BREVO_API_BASE_URL =
  import.meta.env.VITE_BREVO_API_BASE_URL ?? "http://localhost:8000/brevo/api/v1";

async function syncContactToBrevo(contact: {
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  source: string;
}) {
  try {
    await fetch(`${BREVO_API_BASE_URL}/public/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    });
  } catch {
    // Best-effort only — never surface Brevo sync failures to the caller.
  }
}

type PublicTourMeta = { label: string; value: string };

export type PublicTourDeparture = {
  tourId: string;
  date: string;
  returnDate?: string | null;
  availableSlots: number;
};

type PublicTourListItem = {
  slug: string;
  title: string;
  city: string;
  country?: string | null;
  continent?: string | null;
  lat?: number | null;
  lng?: number | null;
  heroImage: string;
  gallery: string[];
  meta: PublicTourMeta[];
  relatedSlugs: string[];
  departures: PublicTourDeparture[];
  estimatedNextDate?: string | null;
  bookingCtaLabel?: string | null;
  status?: string | null;
  price?: string | null;
  dates?: string | null;
  month?: string | null;
  departureDate?: string | null;
  returnDate?: string | null;
  duration?: string | null;
  duration_days?: number | null;
};

type PublicTourProgramDay = { date: string; title: string; body: string; images?: string[] };

type PublicHotelItem = {
  image?: string | null;
  title: string;
  location?: string | null;
  price?: string | null;
  rating?: string | null;
};

type PublicTransportOption = {
  mode: string;
  departureCity: string;
  price?: string | null;
};

type PublicTourDetail = PublicTourListItem & {
  description: string[];
  sourceUrl?: string | null;
  price?: string | null;
  duration?: string | null;
  dates?: string | null;
  status?: string | null;
  program: PublicTourProgramDay[];
  highlights: string[];
  hotels: PublicHotelItem[];
  transport: PublicTransportOption[];
  bookingConditions: string[];
  cancellation: string[];
  included: string[];
  notIncluded: string[];
  addons: string[];
  packages?: TripPackage[];
  addonsDetailed?: TripAddon[];
  checkoutQuestions?: any[];
  tasks?: any[];
};

type PublicTourListResponse = {
  data: PublicTourListItem[];
  meta: { total: number; page: number | null; limit: number | null };
};

type TripListParams = {
  region?: string;
  status?: string;
  exclude?: string;
  limit?: number;
  source?: string;
  slugs?: string[];
};

export type Destination = {
  slug: string;
  name: string;
  country: string;
  continent: string;
  image: string;
  description: string;
  sourceUrl?: string | null;
};

type DestinationListResponse = {
  data: Destination[];
  meta: { total: number; page: number | null; limit: number | null };
};

async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  baseUrl: string = WE_TRAVEL_API_BASE_URL,
): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail ?? body.error ?? `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

function metaValue(meta: PublicTourMeta[] | undefined, label: string): string | undefined {
  if (!meta) return undefined;
  return meta.find((m) => m.label.toLowerCase() === label.toLowerCase())?.value;
}

export function normalizeTripStatus(
  rawStatus?: string | null,
  returnOrDepartureDate?: string | null,
): "Open" | "Completed" | "Sold out" {
  const s = (rawStatus || "").trim().toLowerCase();
  if (
    s === "past" ||
    s === "deactive" ||
    s === "deactivated" ||
    s === "inactive" ||
    s === "completed" ||
    s === "archived" ||
    s === "draft" ||
    s === "daft"
  ) {
    return "Completed";
  }
  if (s === "sold out" || s === "cancelled" || s === "closed") {
    return "Sold out";
  }

  // If return or departure date is in the past, treat as Completed
  if (returnOrDepartureDate) {
    try {
      const nowStr = new Date().toISOString().slice(0, 10);
      const targetStr = returnOrDepartureDate.slice(0, 10);
      if (targetStr && nowStr > targetStr) {
        return "Completed";
      }
    } catch {
      // ignore date parse errors
    }
  }

  if (s === "upcoming" || s === "active" || s === "open") {
    return "Open";
  }
  return "Open";
}

export function fixImageUrl(url?: string | null): string {
  if (!url || typeof url !== "string") return url ?? "";
  const origin = WE_TRAVEL_API_ROOT_URL.replace(/\/we-travel\/api\/v1$/, "");
  if (url.startsWith("http://localhost:8000") || url.startsWith("http://127.0.0.1:8000")) {
    return url.replace(/^http:\/\/(localhost|127\.0\.0\.1):8000/, origin);
  }
  if (url.startsWith("/uploads/")) {
    return `${origin}${url}`;
  }
  // Backend-stored uploads can end up saved as plain http:// (e.g. if the reverse proxy
  // in front of production didn't forward X-Forwarded-Proto at upload time). Rewrite any
  // insecure URL pointing at our own API host to the site's actual https origin, so it
  // never triggers mixed-content blocking regardless of what got persisted in the DB.
  try {
    const parsed = new URL(url);
    const originUrl = new URL(origin);
    if (parsed.protocol === "http:" && parsed.hostname === originUrl.hostname) {
      parsed.protocol = originUrl.protocol;
      parsed.port = originUrl.port;
      return parsed.toString();
    }
  } catch {
    // Not a valid absolute URL — leave as-is.
  }
  return url;
}

/**
 * Trip length shown on cards, headers and meta descriptions. The WordPress
 * import stored a placeholder "4h" Duration on most multi-day trips, so the
 * real day count (duration_days, or the departure/return dates) wins, and an
 * hours-only value is never shown for a trip.
 */
function tripDuration(
  item: {
    duration?: string | null;
    duration_days?: number | null;
    departureDate?: string | null;
    returnDate?: string | null;
  },
  metaDuration: string | undefined,
  fallback: string | undefined,
): string | undefined {
  if (item.duration_days && item.duration_days > 0) {
    return `${item.duration_days} ${item.duration_days === 1 ? "day" : "days"}`;
  }
  if (item.departureDate && item.returnDate) {
    const start = Date.parse(item.departureDate.slice(0, 10));
    const end = Date.parse(item.returnDate.slice(0, 10));
    if (!Number.isNaN(start) && !Number.isNaN(end) && end >= start) {
      const days = Math.round((end - start) / 86_400_000) + 1;
      return `${days} ${days === 1 ? "day" : "days"}`;
    }
  }
  const candidate = item.duration ?? metaDuration ?? fallback;
  if (!candidate || /^\s*\d+(?:[.,]\d+)?\s*h(?:ours?|rs?)?\s*$/i.test(candidate)) return undefined;
  return candidate;
}

// The map pin is derived from the trip's destination country (approximate centroid).
// month/dates come straight from the backend (crud._trip_calendar_info), which
// derives them from the trip's real Tour departures — never hardcoded here.
function toTrip(item: PublicTourListItem): Trip {
  const staticMatch = TRIPS.find(
    (t) =>
      t.slug === item.slug ||
      item.slug.startsWith(t.slug) ||
      t.slug.startsWith(item.slug) ||
      item.slug.split("-")[0] === t.slug.split("-")[0],
  );

  return {
    slug: item.slug,
    destination: item.title,
    country: item.country || item.city,
    continent: item.continent ?? undefined,
    image: fixImageUrl(item.heroImage),
    month: item.month ?? "-",
    dates: item.dates ?? "Dates on request",
    departureDate: item.departureDate ?? undefined,
    returnDate: item.returnDate ?? undefined,
    price:
      item.price && item.price !== "On request"
        ? item.price
        : (metaValue(item.meta, "Price") ?? staticMatch?.price ?? "On request"),
    status: normalizeTripStatus(
      item.status ?? staticMatch?.status,
      item.returnDate ?? item.departureDate,
    ),
    duration: tripDuration(item, metaValue(item.meta, "Duration"), staticMatch?.duration),
    participants: metaValue(item.meta, "Group size") ?? staticMatch?.participants,
    highlightsTag: metaValue(item.meta, "Category") ?? staticMatch?.highlightsTag,
    program: staticMatch?.program ?? [],
    highlights: staticMatch?.highlights ?? [],
    hotels: staticMatch?.hotels ?? [],
    bookingConditions: staticMatch?.bookingConditions ?? [],
    cancellation: staticMatch?.cancellation ?? [],
    included: staticMatch?.included ?? [],
    notIncluded: staticMatch?.notIncluded ?? [],
    addons: staticMatch?.addons ?? [],
    gallery: item.gallery?.map((g) => fixImageUrl(g)),
    lat: item.lat ?? null,
    lng: item.lng ?? null,
    map: item.lat != null && item.lng != null ? latLngToMapPercent(item.lat, item.lng) : undefined,
    departures: item.departures.map((d) => ({
      tourId: d.tourId,
      date: d.date,
      returnDate: d.returnDate ?? undefined,
      availableSlots: d.availableSlots,
    })),
    estimatedNextDate: item.estimatedNextDate ?? null,
    bookingCtaLabel: item.bookingCtaLabel ?? null,
  };
}

import { cleanRawMarkup } from "@/lib/sanitizeProgramText";

function toTripDetail(item: PublicTourDetail): Trip {
  const base = toTrip(item);
  const staticMatch = TRIPS.find(
    (t) =>
      t.slug === item.slug ||
      item.slug.startsWith(t.slug) ||
      t.slug.startsWith(item.slug) ||
      item.slug.split("-")[0] === t.slug.split("-")[0],
  );
  return {
    ...base,
    continent: item.continent ?? base.continent,
    dates: item.dates ?? base.dates,
    price:
      item.price && item.price !== "On request"
        ? item.price
        : (metaValue(item.meta, "Price") ?? staticMatch?.price ?? base.price),
    status: normalizeTripStatus(item.status ?? base.status, item.returnDate ?? item.departureDate),
    duration: tripDuration(item, metaValue(item.meta, "Duration"), staticMatch?.duration),
    intro: item.description?.map(cleanRawMarkup).filter(Boolean).join("\n\n") || staticMatch?.intro,
    program: item.program?.length
      ? item.program.map((p) => ({
          ...p,
          title: cleanRawMarkup(p.title),
          body: cleanRawMarkup(p.body),
          date: cleanRawMarkup(p.date),
          images: p.images?.map((img) => fixImageUrl(img)),
        }))
      : (staticMatch?.program ?? []),
    highlights: item.highlights?.length
      ? item.highlights.map(cleanRawMarkup)
      : (staticMatch?.highlights ?? []),
    hotels: item.hotels?.length
      ? item.hotels.map((h) =>
          typeof h === "object" && h
            ? { ...h, image: h.image ? fixImageUrl(h.image) : h.image }
            : h,
        )
      : (staticMatch?.hotels ?? []),
    // Transport is purely dynamic — no static/mock fallback, unlike the other fields above.
    transport: item.transport ?? [],
    bookingConditions: item.bookingConditions?.length
      ? item.bookingConditions.map(cleanRawMarkup)
      : (staticMatch?.bookingConditions ?? []),
    cancellation: item.cancellation?.length
      ? item.cancellation.map(cleanRawMarkup)
      : (staticMatch?.cancellation ?? []),
    included: item.included?.length
      ? item.included.map(cleanRawMarkup)
      : (staticMatch?.included ?? []),
    notIncluded: item.notIncluded?.length
      ? item.notIncluded.map(cleanRawMarkup)
      : (staticMatch?.notIncluded ?? []),
    addons: item.addons?.length ? item.addons.map(cleanRawMarkup) : (staticMatch?.addons ?? []),
    // Structured — no static/mock fallback, only ever real trip_metadata data.
    packages: item.packages ?? [],
    addonsDetailed: item.addonsDetailed ?? [],
    checkoutQuestions: item.checkoutQuestions,
    tasks: item.tasks,
  };
}

async function fetchTripsInternal(params: TripListParams = {}): Promise<Trip[]> {
  const search = new URLSearchParams();
  search.set("limit", params.limit ? String(params.limit) : "2000");
  search.set("site", "trip");
  if (params.source) search.set("source", params.source);
  if (params.slugs?.length) search.set("slugs", params.slugs.join(","));
  const qs = search.toString();
  const res = await apiFetch<PublicTourListResponse>(`/tours${qs ? `?${qs}` : ""}`);
  const trips = res.data.map((item) => toTrip(item));
  return params.exclude ? trips.filter((t) => t.slug !== params.exclude) : trips;
}

async function fetchTripInternal(slug: string): Promise<Trip | undefined> {
  // An unknown/unpublished slug must surface as a 404 page, not a 500: the
  // backend answers 404 for it, which apiFetch would otherwise throw.
  const res = await fetch(`${WE_TRAVEL_API_BASE_URL}/tours/${encodeURIComponent(slug)}?site=trip`, {
    headers: { "Content-Type": "application/json" },
  });
  if (res.status === 404) return undefined;
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail ?? body.error ?? `Request failed with status ${res.status}`);
  }
  return toTripDetail((await res.json()) as PublicTourDetail);
}

async function fetchDestinationsInternal(): Promise<Destination[]> {
  const res = await apiFetch<DestinationListResponse>("/destinations");
  // Only the fields the pages use are returned. The raw `description` column
  // carries imported WordPress markup (incl. base64 FareHarbor embeds) and was
  // being serialised into every listing page's HTML (~300 KB per page).
  return res.data.map((d) => ({
    slug: d.slug,
    name: d.name,
    country: d.country,
    continent: d.continent,
    image: fixImageUrl(d.image),
    description: "",
  }));
}

export type SiteStats = {
  countriesVisited: string;
  clientsPerYear: string;
};

export type SiteReview = {
  id: string;
  tripTitle?: string | null;
  month?: string | null;
  year?: number | null;
  content: string;
  // Present only for Google-sourced reviews — manually entered ones never set these.
  authorName?: string | null;
  rating?: number | null;
};

async function fetchReviewsInternal(): Promise<SiteReview[]> {
  try {
    const res = await apiFetch<
      {
        id: string;
        trip_title?: string | null;
        month?: string | null;
        year?: number | null;
        content: string;
        author_name?: string | null;
        rating?: number | null;
      }[]
    >("/site-reviews", undefined, WE_TRAVEL_API_ROOT_URL);
    return res.map((r) => ({
      id: r.id,
      tripTitle: r.trip_title,
      month: r.month,
      year: r.year,
      content: r.content,
      authorName: r.author_name,
      rating: r.rating,
    }));
  } catch {
    return [];
  }
}

// Manually entered from the WeTravel CRM (Website Trips page) — never computed
// from trip/booking counts. Falls back to the site's long-standing marketing
// numbers if the CRM hasn't set a value yet or the request fails.
const SITE_STATS_FALLBACK: SiteStats = { countriesVisited: "50", clientsPerYear: "20,000" };

async function fetchSiteStatsInternal(): Promise<SiteStats> {
  try {
    const res = await apiFetch<{
      countries_visited?: string | null;
      clients_per_year?: string | null;
    }>("/site-stats", undefined, WE_TRAVEL_API_ROOT_URL);
    return {
      countriesVisited: res.countries_visited || SITE_STATS_FALLBACK.countriesVisited,
      clientsPerYear: res.clients_per_year || SITE_STATS_FALLBACK.clientsPerYear,
    };
  } catch {
    return SITE_STATS_FALLBACK;
  }
}

export type CmsSectionItem = {
  id: string;
  title?: string | null;
  subtitle?: string | null;
  body?: string | null;
  imageUrl?: string | null;
  linkUrl?: string | null;
};

export type CmsSection = {
  sectionKey: string;
  title?: string | null;
  subtitle?: string | null;
  body?: string | null;
  imageUrl?: string | null;
  items: CmsSectionItem[];
};

export type CmsPage = {
  slug: string;
  title?: string | null;
  sections: CmsSection[];
};

async function fetchCmsPageInternal(slug: string, lang?: string): Promise<CmsPage | undefined> {
  try {
    const query = lang ? `?lang=${encodeURIComponent(lang)}` : "";
    const res = await apiFetch<{
      slug: string;
      title?: string | null;
      sections: {
        section_key: string;
        title?: string | null;
        subtitle?: string | null;
        body?: string | null;
        image_url?: string | null;
        items?: {
          id: string;
          title?: string | null;
          subtitle?: string | null;
          body?: string | null;
          image_url?: string | null;
          link_url?: string | null;
        }[];
      }[];
    }>(`/cms/pages/${slug}${query}`, undefined, WE_TRAVEL_API_ROOT_URL);
    return {
      slug: res.slug,
      title: res.title,
      sections: (res.sections || []).map((sec) => ({
        sectionKey: sec.section_key,
        title: sec.title,
        subtitle: sec.subtitle,
        body: sec.body,
        imageUrl: fixImageUrl(sec.image_url),
        items: (sec.items || []).map((item) => ({
          id: item.id,
          title: item.title,
          subtitle: item.subtitle,
          body: item.body,
          imageUrl: fixImageUrl(item.image_url),
          linkUrl: item.link_url,
        })),
      })),
    };
  } catch {
    // Page not seeded yet, or the CMS is unreachable — caller falls back to hardcoded copy.
    return undefined;
  }
}

export function getCmsSection(
  page: CmsPage | undefined,
  sectionKey: string,
): CmsSection | undefined {
  return page?.sections.find((sec) => sec.sectionKey === sectionKey);
}

export type BankTransferSettings = {
  bankAccountHolder?: string | null;
  bankIban?: string | null;
  bankSwift?: string | null;
  bankName?: string | null;
};

// Company-wide bank transfer receiving account, shown at checkout -- database-driven
// (we_travel.company_settings), not hardcoded. Returns undefined if unreachable so the
// caller can show an empty/loading state rather than fabricated bank details.
export async function fetchBankTransferSettings(): Promise<BankTransferSettings | undefined> {
  try {
    return await apiFetch<BankTransferSettings>("/settings/bank-transfer");
  } catch {
    return undefined;
  }
}

export type CmsFormField = {
  name: string;
  label: string;
  fieldType: string;
  required: boolean;
  options: string[] | null;
};

export type CmsForm = {
  formKey: string;
  title?: string | null;
  fields: CmsFormField[];
};

async function fetchCmsFormInternal(formKey: string, lang?: string): Promise<CmsForm | undefined> {
  try {
    const query = lang ? `?lang=${encodeURIComponent(lang)}` : "";
    const res = await apiFetch<{
      form_key: string;
      title?: string | null;
      fields: {
        name: string;
        label: string;
        field_type: string;
        required: boolean;
        options?: string[] | null;
      }[];
    }>(`/cms/forms/${formKey}${query}`, undefined, WE_TRAVEL_API_ROOT_URL);
    return {
      formKey: res.form_key,
      title: res.title,
      fields: (res.fields || []).map((f) => ({
        name: f.name,
        label: f.label,
        fieldType: f.field_type,
        required: f.required,
        options: f.options ?? null,
      })),
    };
  } catch {
    return undefined;
  }
}

// A select option can be encoded as "value::Label" when the submitted value
// must differ from the displayed text (e.g. a yes/no select whose value is
// the literal string "true"/"false"); otherwise the same string is both.
export function parseCmsOption(raw: string): { value: string; label: string } {
  const sep = raw.indexOf("::");
  return sep === -1
    ? { value: raw, label: raw }
    : { value: raw.slice(0, sep), label: raw.slice(sep + 2) };
}

export type PublicParticipant = {
  firstName: string;
  lastName: string;
  email?: string;
  passportNumber?: string;
  address?: string;
  phone?: string;
  dob?: string;
  notes?: string;
};

export type PublicAddon = {
  name: string;
  quantity: number;
  price?: number;
};

export type BookingPayload = {
  tripSlug: string;
  name: string;
  email: string;
  phone: string;
  travelers: number;
  paymentMethod: "card" | "bank";
  paymentToken?: string;
  tourId?: string;
  departureDate?: string;
  participants?: PublicParticipant[];
  addons?: PublicAddon[];
  paymentAmountType?: "full" | "deposit";
  // id of one of Trip.packages, selected on the "Select Package" step.
  packageId?: string;
  discountCode?: string;
  // Customer's access token (see src/lib/auth.ts) — Trip Registration requires
  // being logged in; the backend rejects this call without it. Stripped out
  // before the rest of the payload is sent as the JSON body, sent instead as
  // an Authorization header.
  authToken?: string;
};

export type BookingResult = {
  id: string;
  status: string;
  message: string;
  clientSecret?: string | null;
  paymentIntentId?: string | null;
};

async function createBookingInternal(payload: BookingPayload): Promise<BookingResult> {
  // This function runs server-side via createServerFn, so authToken must be
  // forwarded explicitly. We keep this for SSR compatibility but the exported
  // createBooking() calls directly from the browser to avoid header stripping.
  const { authToken, ...body } = payload;
  return apiFetch<BookingResult>("/bookings", {
    method: "POST",
    body: JSON.stringify(body),
    headers: authToken ? { Authorization: `Bearer ${authToken}` } : undefined,
  });
}

async function confirmBookingPaymentInternal(paymentIntentId: string) {
  return apiFetch<{
    status: string;
    paymentStatus: string;
    bookingId: string;
    bookingStatus: string | null;
  }>("/bookings/confirm-payment", { method: "POST", body: JSON.stringify({ paymentIntentId }) });
}

export type InquiryPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  destination?: string;
  groupSize?: number;
  inquiryType: string;
  message: string;
  language: string;
  subscribeNewsletter?: boolean;
};

async function syncBrevoSubscriber(email: string, firstName?: string, lastName?: string) {
  try {
    await apiFetch(
      "/public/subscribe",
      {
        method: "POST",
        body: JSON.stringify({
          email,
          first_name: firstName || undefined,
          last_name: lastName || undefined,
          source: "artchitectours-grid-journey",
        }),
      },
      BREVO_API_BASE_URL,
    );
  } catch (err) {
    console.error("[brevo] subscriber sync failed (non-blocking):", err);
  }
}

async function createInquiryInternal(payload: InquiryPayload) {
  const result = await apiFetch<{ id: string; status: string }>(
    "/inquiries",
    { method: "POST", body: JSON.stringify(payload) },
    TRIP_SERVICE_API_BASE_URL,
  );
  await syncContactToBrevo({
    email: payload.email,
    first_name: payload.firstName,
    last_name: payload.lastName,
    phone: payload.phone,
    source: "Trips Portal Inquiry",
  });
  return result;
}

export type NewsletterPayload = {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  destination: string;
  groupSize: number;
  inquiryType: string;
  message?: string;
  subscribeNewsletter: boolean;
  language: string;
};

async function subscribeNewsletterInternal(payload: NewsletterPayload) {
  let result = { status: "subscribed" };

  // 1. If user checked "Yes, subscribe me", register email in the newsletter list (triggers welcome email)
  if (payload.subscribeNewsletter) {
    try {
      result = await apiFetch<{ status: string }>(
        "/newsletter",
        { method: "POST", body: JSON.stringify({ email: payload.email }) },
        TRIP_SERVICE_API_BASE_URL,
      );
    } catch (err) {
      console.error("[newsletter] subscription call failed:", err);
    }
  }

  // 2. Register as a complete inquiry lead in the backend so it maps to the CRM, lists, etc.
  try {
    await apiFetch(
      "/inquiries",
      {
        method: "POST",
        body: JSON.stringify({
          firstName: payload.firstName,
          lastName: payload.lastName,
          email: payload.email,
          phone: payload.phone || "",
          destination: payload.destination,
          groupSize: payload.groupSize,
          inquiryType: payload.inquiryType,
          message: payload.message || "Newsletter subscription request.",
          language: payload.language,
          subscribeNewsletter: payload.subscribeNewsletter,
        }),
      },
      TRIP_SERVICE_API_BASE_URL,
    );
  } catch (err) {
    console.error("[newsletter] inquiry sync failed:", err);
  }

  // 3. Sync to Brevo-clone database
  await syncContactToBrevo({
    email: payload.email,
    first_name: payload.firstName,
    last_name: payload.lastName,
    phone: payload.phone,
    source: `Trips Portal Newsletter (${payload.destination})`,
  });

  return result;
}

const getTripsServer = createServerFn({ method: "GET" })
  .validator((params: TripListParams) => params)
  .handler(async ({ data }) => {
    return fetchTripsInternal(data);
  });

const getTripServer = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data }) => {
    return fetchTripInternal(data);
  });

const getDestinationsServer = createServerFn({ method: "GET" }).handler(async () => {
  return fetchDestinationsInternal();
});

const getSiteStatsServer = createServerFn({ method: "GET" }).handler(async () => {
  return fetchSiteStatsInternal();
});

const getReviewsServer = createServerFn({ method: "GET" }).handler(async () => {
  return fetchReviewsInternal();
});

const getCmsPageServer = createServerFn({ method: "GET" })
  .validator((params: { slug: string; lang?: string }) => params)
  .handler(async ({ data, context }) => {
    let lang = data.lang;
    if (!lang) {
      const cookie = (context as any)?.request?.headers?.get("cookie") || "";
      const match = cookie.match(/trips_lang=([^;]+)/);
      lang = match ? match[1] : "ENG";
    }
    return fetchCmsPageInternal(data.slug, lang);
  });

const getCmsFormServer = createServerFn({ method: "GET" })
  .validator((params: { formKey: string; lang?: string }) => params)
  .handler(async ({ data, context }) => {
    let lang = data.lang;
    if (!lang) {
      const cookie = (context as any)?.request?.headers?.get("cookie") || "";
      const match = cookie.match(/trips_lang=([^;]+)/);
      lang = match ? match[1] : "ENG";
    }
    return fetchCmsFormInternal(data.formKey, lang);
  });

const createBookingServer = createServerFn({ method: "POST" })
  .validator((payload: BookingPayload) => payload)
  .handler(async ({ data }) => {
    return createBookingInternal(data);
  });

const confirmBookingPaymentServer = createServerFn({ method: "POST" })
  .validator((paymentIntentId: string) => paymentIntentId)
  .handler(async ({ data }) => {
    return confirmBookingPaymentInternal(data);
  });

const createInquiryServer = createServerFn({ method: "POST" })
  .validator((payload: InquiryPayload) => payload)
  .handler(async ({ data }) => {
    return createInquiryInternal(data);
  });

const subscribeNewsletterServer = createServerFn({ method: "POST" })
  .validator((payload: NewsletterPayload) => payload)
  .handler(async ({ data }) => {
    return subscribeNewsletterInternal(data);
  });

export async function fetchTrips(params: TripListParams = {}): Promise<Trip[]> {
  return getTripsServer({ data: params });
}

export async function fetchTrip(slug: string): Promise<Trip | undefined> {
  return getTripServer({ data: slug });
}

export async function fetchDestinations(): Promise<Destination[]> {
  return getDestinationsServer();
}

export async function fetchSiteStats(): Promise<SiteStats> {
  return getSiteStatsServer();
}

export async function fetchReviews(): Promise<SiteReview[]> {
  return getReviewsServer();
}

export function getLanguageFromCookie(): string {
  if (typeof document !== "undefined") {
    const match = document.cookie.match(/trips_lang=([^;]+)/);
    return match ? match[1] : "ENG";
  }
  return "ENG";
}

export async function fetchCmsPage(slug: string, lang?: string): Promise<CmsPage | undefined> {
  const resolvedLang = lang || getLanguageFromCookie();
  return getCmsPageServer({ data: { slug, lang: resolvedLang } });
}

export async function fetchCmsForm(formKey: string, lang?: string): Promise<CmsForm | undefined> {
  const resolvedLang = lang || getLanguageFromCookie();
  return getCmsFormServer({ data: { formKey, lang: resolvedLang } });
}

// Called directly from the browser (bypasses createServerFn) so that the
// Authorization: Bearer <token> header is sent straight to the backend.
// createServerFn proxies through Node which caused the token to not reach
// the we_travel_service's require_customer_login guard reliably.
export async function createBooking(payload: BookingPayload): Promise<BookingResult> {
  const { authToken, ...body } = payload;
  const BOOKING_API_URL = import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/public`
    : "http://localhost:8000/we-travel/api/v1/public";
  const res = await fetch(`${BOOKING_API_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail ?? err.error ?? `Booking failed with status ${res.status}`);
  }
  return res.json() as Promise<BookingResult>;
}

export type PublicDiscountResult = {
  valid: boolean;
  type?: "percent" | "amount";
  value?: number;
  message?: string;
};

export async function validatePublicDiscount(
  code: string,
  tripSlug: string,
): Promise<PublicDiscountResult> {
  const BOOKING_API_URL = import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/public`
    : "http://localhost:8000/we-travel/api/v1/public";
  const res = await fetch(`${BOOKING_API_URL}/bookings/validate-discount`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, tripSlug }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    return { valid: false, message: err.detail ?? "Could not validate discount code." };
  }
  return res.json() as Promise<PublicDiscountResult>;
}

export async function confirmBookingPayment(paymentIntentId: string) {
  const BOOKING_API_URL = import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/public`
    : "http://localhost:8000/we-travel/api/v1/public";
  const res = await fetch(`${BOOKING_API_URL}/bookings/confirm-payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ paymentIntentId }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(
      err.detail ?? err.error ?? `Payment confirmation failed with status ${res.status}`,
    );
  }
  return res.json();
}

export async function createInquiry(payload: InquiryPayload) {
  return createInquiryServer({ data: payload });
}

export async function subscribeNewsletter(payload: NewsletterPayload) {
  return subscribeNewsletterServer({ data: payload });
}

import type { Trip } from "@/components/site/TripCard";
import { countryToMapPosition } from "@/lib/mapCoordinates";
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

const TOURS_API_BASE_URL =
  import.meta.env.VITE_TOURS_API_BASE_URL ??
  (import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace("/we-travel/api/v1", "/tours/api")
    : "http://localhost:8000/tours/api");

export type StatsResponse = {
  collaborators: number;
  cities: number;
  countries: number;
  personsPerYear: number;
  clients: number;
};
// Inquiries/newsletter have no equivalent route in we_travel_service yet, so they still go
// to trip-service, which already implements them.
const TRIP_SERVICE_API_BASE_URL =
  import.meta.env.VITE_TRIP_SERVICE_API_URL ??
  import.meta.env.VITE_TRIP_API_BASE_URL ??
  "http://localhost:8007/api/v1/trip";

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
  heroImage: string;
  gallery: string[];
  meta: PublicTourMeta[];
  relatedSlugs: string[];
  departures: PublicTourDeparture[];
};

type PublicTourProgramDay = { date: string; title: string; body: string };

type PublicHotelItem = {
  image?: string | null;
  title: string;
  location?: string | null;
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
  bookingConditions: string[];
  cancellation: string[];
  included: string[];
  notIncluded: string[];
  addons: string[];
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

function metaValue(meta: PublicTourMeta[], label: string): string | undefined {
  return meta.find((m) => m.label === label)?.value;
}

// Month isn't exposed by we_travel_service's public API yet, so it stays a placeholder.
// The map pin is derived from the trip's destination country (approximate centroid).
function toTrip(item: PublicTourListItem): Trip {
  return {
    slug: item.slug,
    destination: item.title,
    country: item.city,
    image: item.heroImage,
    month: "-",
    dates: "Dates on request",
    price: "On request",
    status: "Open",
    duration: metaValue(item.meta, "Duration"),
    participants: metaValue(item.meta, "Group size"),
    highlightsTag: metaValue(item.meta, "Category"),
    program: [],
    highlights: [],
    hotels: [],
    bookingConditions: [],
    cancellation: [],
    included: [],
    notIncluded: [],
    addons: [],
    gallery: item.gallery,
    map: countryToMapPosition(item.country),
    departures: item.departures.map((d) => ({
      tourId: d.tourId,
      date: d.date,
      returnDate: d.returnDate ?? undefined,
      availableSlots: d.availableSlots,
    })),
  };
}

function toTripDetail(item: PublicTourDetail): Trip {
  return {
    ...toTrip(item),
    dates: item.dates ?? "Dates on request",
    price: item.price ?? "On request",
    status: (item.status as Trip["status"]) ?? "Open",
    duration: item.duration ?? metaValue(item.meta, "Duration"),
    intro: item.description.join("\n\n") || undefined,
    program: item.program,
    highlights: item.highlights,
    hotels: item.hotels,
    bookingConditions: item.bookingConditions,
    cancellation: item.cancellation,
    included: item.included,
    notIncluded: item.notIncluded,
    addons: item.addons,
  };
}

async function fetchTripsInternal(params: TripListParams = {}): Promise<Trip[]> {
  const search = new URLSearchParams();
  if (params.limit) search.set("limit", String(params.limit));
  search.set("site", "trip");
  const qs = search.toString();
  const res = await apiFetch<PublicTourListResponse>(`/tours${qs ? `?${qs}` : ""}`);
  const trips = res.data.map((item) => toTrip(item));
  return params.exclude ? trips.filter((t) => t.slug !== params.exclude) : trips;
}

async function fetchTripInternal(slug: string): Promise<Trip | undefined> {
  try {
    const item = await apiFetch<PublicTourDetail>(`/tours/${encodeURIComponent(slug)}?site=trip`);
    return toTripDetail(item);
  } catch {
    return undefined;
  }
}

async function fetchDestinationsInternal(): Promise<Destination[]> {
  const res = await apiFetch<DestinationListResponse>("/destinations");
  return res.data;
}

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
};

async function createBookingInternal(payload: BookingPayload) {
  return apiFetch<{ id: string; status: string; message: string }>("/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export type InquiryPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  destination?: string;
  groupSize?: number;
  inquiryType: string;
  message: string;
  language: string;
  subscribeNewsletter: boolean;
};

async function createInquiryInternal(payload: InquiryPayload) {
  return apiFetch<{ id: string; status: string }>(
    "/inquiries",
    { method: "POST", body: JSON.stringify(payload) },
    TRIP_SERVICE_API_BASE_URL,
  );
}

async function subscribeNewsletterInternal(email: string) {
  return apiFetch<{ status: string }>(
    "/newsletter",
    { method: "POST", body: JSON.stringify({ email }) },
    TRIP_SERVICE_API_BASE_URL,
  );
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

const createBookingServer = createServerFn({ method: "POST" })
  .validator((payload: BookingPayload) => payload)
  .handler(async ({ data }) => {
    return createBookingInternal(data);
  });

const createInquiryServer = createServerFn({ method: "POST" })
  .validator((payload: InquiryPayload) => payload)
  .handler(async ({ data }) => {
    return createInquiryInternal(data);
  });

const subscribeNewsletterServer = createServerFn({ method: "POST" })
  .validator((email: string) => email)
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

export async function createBooking(payload: BookingPayload) {
  return createBookingServer({ data: payload });
}

export async function createInquiry(payload: InquiryPayload) {
  return createInquiryServer({ data: payload });
}

export async function subscribeNewsletter(email: string) {
  return subscribeNewsletterServer({ data: email });
}

const getStatsServer = createServerFn({ method: "GET" }).handler(async () => {
  return apiFetch<StatsResponse>("/stats", undefined, TOURS_API_BASE_URL);
});

export async function fetchStats(): Promise<StatsResponse> {
  return getStatsServer();
}

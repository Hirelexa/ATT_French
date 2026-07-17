import type { Trip } from "@/components/site/TripCard";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8007/api/v1/trip";

type TripListResponse = {
  data: Trip[];
  meta: { total: number; page: number; limit: number };
};

type TripListParams = {
  region?: string;
  status?: string;
  exclude?: string;
  limit?: number;
};

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail ?? `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function fetchTrips(params: TripListParams = {}): Promise<Trip[]> {
  const search = new URLSearchParams();
  if (params.region) search.set("region", params.region);
  if (params.status) search.set("status", params.status);
  if (params.exclude) search.set("exclude", params.exclude);
  if (params.limit) search.set("limit", String(params.limit));
  const qs = search.toString();
  const res = await apiFetch<TripListResponse>(`/trips${qs ? `?${qs}` : ""}`);
  return res.data;
}

export async function fetchTrip(slug: string): Promise<Trip | undefined> {
  try {
    return await apiFetch<Trip>(`/trips/${encodeURIComponent(slug)}`);
  } catch {
    return undefined;
  }
}

export type BookingPayload = {
  tripSlug: string;
  name: string;
  email: string;
  phone: string;
  travelers: number;
  paymentMethod: "card" | "bank";
  paymentToken?: string;
};

export async function createBooking(payload: BookingPayload) {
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

export async function createInquiry(payload: InquiryPayload) {
  return apiFetch<{ id: string; status: string }>("/inquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function subscribeNewsletter(email: string) {
  return apiFetch<{ status: string }>("/newsletter", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

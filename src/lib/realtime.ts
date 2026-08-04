// Live updates from we_travel_service's SSE stream (see
// backend/we_travel_service/app/realtime/stream.py). Trip/tour/booking/payment
// content is authored in the WeTravel admin (A-T-T) and this site already reads
// it live via the public API — see the "staleTime: 0" comment in
// routes/trips.index.tsx. This closes the remaining gap: previously a change
// only showed up on the next navigation/refresh; this pushes it instantly.
const WE_TRAVEL_API_BASE_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/public`
    : "http://localhost:8000/we-travel/api/v1/public");

// The stream is mounted at the service root, not under /api/v1/public.
const STREAM_URL = WE_TRAVEL_API_BASE_URL.replace(/\/api\/v1\/public\/?$/, "") + "/realtime/stream";

const RECONNECT_DELAY_MS = 3000;

export type RealtimeEvent = {
  event_id: string;
  event_type: string;
  source_service: string;
  occurred_at: string;
  data: Record<string, unknown>;
};

/** Subscribes to live backend events. Returns an unsubscribe function. Safe to
 * call during SSR/build (EventSource is browser-only) — it's a no-op there. */
export function subscribeRealtime(onEvent: (event: RealtimeEvent) => void): () => void {
  if (typeof window === "undefined" || typeof EventSource === "undefined") {
    return () => {};
  }

  let source: EventSource | null = null;
  let closed = false;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  function connect() {
    if (closed) return;
    source = new EventSource(STREAM_URL);
    source.onmessage = (e) => {
      try {
        onEvent(JSON.parse(e.data));
      } catch {
        // Ignore malformed/keepalive frames.
      }
    };
    source.onerror = () => {
      source?.close();
      if (!closed) reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
    };
  }

  connect();

  return () => {
    closed = true;
    if (reconnectTimer) clearTimeout(reconnectTimer);
    source?.close();
  };
}

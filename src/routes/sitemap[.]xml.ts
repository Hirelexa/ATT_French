import { createFileRoute } from "@tanstack/react-router";
import { fetchDestinations, fetchMotTrips, fetchTrips } from "@/lib/api";
import { groupTripsByRegion } from "@/lib/regions";
import { canonicalUrl } from "@/lib/seo";

/**
 * SEO-09: XML sitemap of the publishable canonical inventory, built at request
 * time from the same public API the pages render (so it never lists deleted or
 * test trips the way the old build-time file did). Login, registration,
 * booking and filter URLs are excluded. No <lastmod>: the API exposes no
 * modification date and an invented one would be misleading.
 */
const STATIC_PATHS: Array<[string, string]> = [
  ["/", "1.0"],
  ["/trips", "0.9"],
  ["/trips/next-departures", "0.9"],
  ["/destinations", "0.8"],
  ["/services", "0.6"],
  ["/services?service=group-trips", "0.6"],
  ["/services?service=custom-itineraries", "0.6"],
  ["/services?service=corporate", "0.6"],
  ["/make-your-own-trip", "0.7"],
  ["/club", "0.5"],
  ["/about", "0.5"],
  ["/contact", "0.5"],
  ["/legal-note", "0.2"],
];

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const entry = (path: string, priority: string) =>
  `  <url><loc>${xmlEscape(canonicalUrl(path))}</loc><priority>${priority}</priority></url>`;

async function buildSitemap(): Promise<string> {
  const lines = STATIC_PATHS.map(([p, prio]) => entry(p, prio));
  try {
    const [trips, destinations] = await Promise.all([fetchTrips(), fetchDestinations()]);
    for (const region of groupTripsByRegion(trips, destinations)) {
      if (region.trips.length) lines.push(entry(`/destinations/${region.slug}`, "0.7"));
    }
    const seen = new Set<string>();
    for (const trip of trips) {
      if (!trip.slug || seen.has(trip.slug)) continue;
      seen.add(trip.slug);
      lines.push(entry(`/trips/${trip.slug}`, trip.status === "Open" ? "0.8" : "0.4"));
    }
  } catch (error) {
    console.error("[sitemap] trips API unavailable, static pages only", error);
  }
  try {
    const seen = new Set<string>();
    for (const mot of await fetchMotTrips()) {
      if (!mot.slug || seen.has(mot.slug)) continue;
      seen.add(mot.slug);
      lines.push(entry(`/make-your-own-trip/${mot.slug}`, "0.6"));
    }
  } catch (error) {
    console.error("[sitemap] make-your-own-trip API unavailable", error);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lines.join("\n")}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(await buildSitemap(), {
          status: 200,
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=900",
          },
        }),
    },
  },
});

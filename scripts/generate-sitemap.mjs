// Generates public/sitemap.xml before each build. Runs as a plain Node script
// (not through Vite), so it can't read `import.meta.env` — it falls back to
// the same production API origin documented in `.env` when no override is set.
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const SITE_URL = "https://artchitectours-grid-journey.vercel.app";

const API_BASE_URL =
  process.env.VITE_API_URL ??
  (process.env.VITE_API_BASE_URL
    ? `${process.env.VITE_API_BASE_URL}/public`
    : "https://3-111-170-250.sslip.io/we-travel/api/v1/public");

const STATIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/services",
  "/destinations",
  "/trips",
  "/trips/next-departures",
];

async function fetchTripSlugs() {
  try {
    const res = await fetch(`${API_BASE_URL}/tours?limit=2000&site=trip`, {
      // The API is served over a self-signed/mismatched cert in this environment
      // (see NODE_TLS_REJECT_UNAUTHORIZED override in src/lib/api.ts); mirror that
      // here so sitemap generation doesn't fail in the same environments the app runs in.
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`Trips API responded ${res.status}`);
    const json = await res.json();
    const items = Array.isArray(json?.data) ? json.data : [];
    return items.map((item) => item.slug).filter(Boolean);
  } catch (err) {
    console.warn(
      `[sitemap] Could not fetch trips (${err.message}) — generating sitemap with static pages only.`,
    );
    return [];
  }
}

function xmlEscape(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function main() {
  const tripSlugs = await fetchTripSlugs();
  const urls = [...STATIC_PATHS, ...tripSlugs.map((slug) => `/trips/${slug}`)];

  const body = urls
    .map((url) => `  <url>\n    <loc>${xmlEscape(SITE_URL + url)}</loc>\n  </url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  const outPath = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "..",
    "public",
    "sitemap.xml",
  );
  await writeFile(outPath, xml, "utf-8");
  console.log(`[sitemap] Wrote ${urls.length} URLs to ${outPath}`);
}

main();

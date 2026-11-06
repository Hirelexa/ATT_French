/**
 * Site-wide configuration derived from build-time environment variables.
 *
 * SEO-05 / SEO-06 / SEO-09 / SEO-24: every canonical, Open Graph URL, sitemap
 * entry, robots directive and redirect target is derived from ONE source of
 * truth instead of the Vercel preview host that used to be hard-coded.
 *
 *   VITE_SITE_URL        Absolute origin of this deployment, e.g. https://artchitectourstravel.com
 *                        (defaults to the preview host so previews keep working).
 *   VITE_SEO_INDEXABLE   "true" ONLY on the final production domain. Anything else
 *                        emits <meta name="robots" content="noindex,nofollow">, an
 *                        X-Robots-Tag header and a disallow-all robots.txt.
 *   VITE_TOURS_SITE_URL  Origin of the sibling tours website (legal note, privacy, tours).
 *   VITE_LEGACY_UPLOADS_ORIGIN  Where the old WordPress media library stays reachable after
 *                        artchitectourstravel.com points to this site (e.g. https://old.artchitectourstravel.com).
 *                        Most trip images are hot-linked from /wp-content/uploads/ on the old domain.
 */

const PREVIEW_ORIGIN = "https://artchitectours-grid-journey.vercel.app";

function readEnv(name: string): string | undefined {
  const value = (import.meta.env as Record<string, string | undefined>)[name];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export const SITE_URL: string = (readEnv("VITE_SITE_URL") ?? PREVIEW_ORIGIN).replace(/\/+$/, "");

/** True only when the build is meant to be crawled and indexed (final domain). */
export const IS_INDEXABLE: boolean = readEnv("VITE_SEO_INDEXABLE") === "true";

export const SITE_NAME = "Artchitectours";

export const TOURS_SITE_URL: string = (
  readEnv("VITE_TOURS_SITE_URL") ?? "https://architectural-canvas-three.vercel.app"
).replace(/\/+$/, "");

/** Origin that still serves the old /wp-content/uploads/ files (unset = no redirect). */
export const LEGACY_UPLOADS_ORIGIN: string | undefined = readEnv(
  "VITE_LEGACY_UPLOADS_ORIGIN",
)?.replace(/\/+$/, "");

/** Legal note / privacy information (published on the tours website, same company). */
export const LEGAL_NOTE_URL = `${TOURS_SITE_URL}/legal-note`;

export const ORGANIZATION = {
  name: "Artchitectours",
  // legalName deliberately omitted: the tours site states "Artchitectours Travel S.L."
  // while the CMS privacy text names "Arquitectura Lúdica S.L." — to be confirmed.
  email: "info@artchitectours.com",
  telephone: "+34 935 196 690",
  address: {
    streetAddress: "C/ Trafalgar 10, 2º Piso 2C",
    postalCode: "08010",
    addressLocality: "Barcelona",
    addressCountry: "ES",
  },
  sameAs: [
    "https://www.facebook.com/artchitectourstravel",
    "https://www.instagram.com/artchitectours/",
    "https://www.youtube.com/user/artchitectoursEsp",
    "https://www.tripadvisor.es/Attraction_Review-g187497-d3916526-Reviews-Artchitectours-Barcelona_Catalonia.html",
  ],
} as const;

/** Default social-sharing image (real brand photo, 1200×630, served from /public). */
export const DEFAULT_OG_IMAGE_PATH = "/og/artchitectours-trips.jpg";

/** Build an absolute URL on the canonical origin from a site-relative path. */
export function absoluteUrl(path: string): string {
  if (!path) return `${SITE_URL}/`;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

/** Absolute URL for crawlers/social cards; data: URIs are dropped. */
export function absoluteAssetUrl(src: string | null | undefined): string | undefined {
  if (!src) return undefined;
  const value = src.trim();
  if (!value || value.startsWith("data:")) return undefined;
  if (value.startsWith("//")) return `https:${value}`;
  if (/^https?:\/\//i.test(value)) return value;
  return absoluteUrl(value);
}

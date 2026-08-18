// Canonical production origin for this app, used for <link rel="canonical">,
// robots.txt/sitemap references and JSON-LD @id/url fields. Update if the
// custom domain changes.
export const SITE_URL = "https://artchitectours-grid-journey.vercel.app";

export function canonicalUrl(pathname: string): string {
  const path = pathname === "/" ? "" : pathname.replace(/\/+$/, "");
  return `${SITE_URL}${path}`;
}

// Organization/TravelAgency structured data shared across every page so
// Search Engines and LLMs can reliably identify the business entity (name,
// contact points, socials) — see "Local Business Schema" / "Contact
// Transparency" in the SEO audit.
export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: "Artchitectours",
  url: SITE_URL,
  description:
    "Artchitectours is a travel agency specialized in architectural trips, curated by architects.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barcelona",
    addressCountry: "ES",
  },
  telephone: "+34 935 196 690",
  email: "info@artchitectours.com",
  sameAs: [
    "https://www.facebook.com/artchitectourstravel",
    "https://www.instagram.com/artchitectours/",
    "https://www.youtube.com/user/artchitectoursEsp",
    "https://www.tripadvisor.es/Attraction_Review-g187497-d3916526-Reviews-Artchitectours-Barcelona_Catalonia.html",
  ],
};

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Artchitectours",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

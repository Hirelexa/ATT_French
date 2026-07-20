// Approximate country centroids (lat/lng), used to place a trip's pin on the
// dotted world map. The map image is a standard equirectangular projection, so
// lat/lng converts directly to an x/y percentage.
type LatLng = { lat: number; lng: number };

const COUNTRY_COORDS: Record<string, LatLng> = {
  spain: { lat: 40.4, lng: -3.7 },
  france: { lat: 46.6, lng: 2.2 },
  italy: { lat: 42.5, lng: 12.5 },
  portugal: { lat: 39.4, lng: -8.2 },
  "united kingdom": { lat: 54.0, lng: -2.0 },
  uk: { lat: 54.0, lng: -2.0 },
  germany: { lat: 51.2, lng: 10.5 },
  netherlands: { lat: 52.1, lng: 5.3 },
  belgium: { lat: 50.5, lng: 4.5 },
  denmark: { lat: 56.0, lng: 10.0 },
  sweden: { lat: 62.0, lng: 15.0 },
  norway: { lat: 62.0, lng: 10.0 },
  finland: { lat: 64.0, lng: 26.0 },
  austria: { lat: 47.5, lng: 14.5 },
  switzerland: { lat: 46.8, lng: 8.2 },
  greece: { lat: 39.0, lng: 22.0 },
  turkey: { lat: 39.0, lng: 35.0 },
  japan: { lat: 36.2, lng: 138.3 },
  china: { lat: 35.9, lng: 104.2 },
  india: { lat: 22.0, lng: 79.0 },
  "united states": { lat: 39.8, lng: -98.6 },
  usa: { lat: 39.8, lng: -98.6 },
  "united states of america": { lat: 39.8, lng: -98.6 },
  mexico: { lat: 23.6, lng: -102.5 },
  brazil: { lat: -14.2, lng: -51.9 },
  argentina: { lat: -38.4, lng: -63.6 },
  morocco: { lat: 31.8, lng: -7.1 },
  egypt: { lat: 26.8, lng: 30.8 },
  "south africa": { lat: -30.6, lng: 22.9 },
  australia: { lat: -25.3, lng: 133.8 },
  "united arab emirates": { lat: 23.4, lng: 53.8 },
  uae: { lat: 23.4, lng: 53.8 },
  canada: { lat: 56.1, lng: -106.3 },
  poland: { lat: 51.9, lng: 19.1 },
  "czech republic": { lat: 49.8, lng: 15.5 },
  czechia: { lat: 49.8, lng: 15.5 },
  hungary: { lat: 47.2, lng: 19.5 },
  ireland: { lat: 53.4, lng: -8.2 },
  "south korea": { lat: 35.9, lng: 127.8 },
  singapore: { lat: 1.35, lng: 103.8 },
  thailand: { lat: 15.9, lng: 100.9 },
  vietnam: { lat: 14.1, lng: 108.3 },
  peru: { lat: -9.2, lng: -75.0 },
  chile: { lat: -35.7, lng: -71.5 },
};

export function countryToMapPosition(country?: string | null): { x: number; y: number } | undefined {
  if (!country) return undefined;
  const coords = COUNTRY_COORDS[country.trim().toLowerCase()];
  if (!coords) return undefined;
  const x = ((coords.lng + 180) / 360) * 100;
  const y = ((90 - coords.lat) / 180) * 100;
  return { x: Math.min(99, Math.max(1, x)), y: Math.min(99, Math.max(1, y)) };
}

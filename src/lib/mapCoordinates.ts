// Country and city centroids (lat/lng), used to place a trip's pin on the
// dotted world map asset (src/assets/dotted-world-map.png).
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
  denmark: { lat: 55.67, lng: 12.56 },
  sweden: { lat: 59.33, lng: 18.06 },
  norway: { lat: 59.91, lng: 10.75 },
  finland: { lat: 60.17, lng: 24.94 },
  iceland: { lat: 64.14, lng: -21.94 },
  austria: { lat: 47.5, lng: 14.5 },
  switzerland: { lat: 46.8, lng: 8.2 },
  greece: { lat: 37.98, lng: 23.72 },
  turkey: { lat: 39.0, lng: 35.0 },
  japan: { lat: 36.2, lng: 138.3 },
  china: { lat: 35.9, lng: 104.2 },
  india: { lat: 22.0, lng: 79.0 },
  "united states": { lat: 39.8, lng: -98.6 },
  usa: { lat: 39.8, lng: -98.6 },
  "united states of america": { lat: 39.8, lng: -98.6 },
  mexico: { lat: 23.6, lng: -102.5 },
  brazil: { lat: -15.78, lng: -47.92 },
  argentina: { lat: -34.6, lng: -58.38 },
  colombia: { lat: 4.6, lng: -74.3 },
  peru: { lat: -9.2, lng: -75.0 },
  chile: { lat: -35.7, lng: -71.5 },
  ecuador: { lat: -1.8, lng: -78.2 },
  morocco: { lat: 33.57, lng: -7.58 },
  egypt: { lat: 30.04, lng: 31.23 },
  tunisia: { lat: 33.9, lng: 9.5 },
  jordan: { lat: 30.6, lng: 36.2 },
  israel: { lat: 31.0, lng: 34.9 },
  "south africa": { lat: -33.92, lng: 18.42 },
  kenya: { lat: -0.02, lng: 37.9 },
  australia: { lat: -33.86, lng: 151.21 },
  "new zealand": { lat: -41.0, lng: 174.9 },
  "united arab emirates": { lat: 25.2, lng: 55.27 },
  uae: { lat: 25.2, lng: 55.27 },
  canada: { lat: 56.1, lng: -106.3 },
  poland: { lat: 51.9, lng: 19.1 },
  "czech republic": { lat: 49.8, lng: 15.5 },
  czechia: { lat: 49.8, lng: 15.5 },
  hungary: { lat: 47.2, lng: 19.5 },
  romania: { lat: 45.9, lng: 24.9 },
  croatia: { lat: 45.1, lng: 15.2 },
  slovenia: { lat: 46.1, lng: 14.8 },
  ireland: { lat: 53.4, lng: -8.2 },
  "south korea": { lat: 35.9, lng: 127.8 },
  singapore: { lat: 1.35, lng: 103.8 },
  thailand: { lat: 15.9, lng: 100.9 },
  vietnam: { lat: 14.1, lng: 108.3 },
  indonesia: { lat: -0.8, lng: 113.9 },
  malaysia: { lat: 4.2, lng: 101.9 },
  philippines: { lat: 12.9, lng: 121.8 },
  barcelona: { lat: 41.38, lng: 2.17 },
  milan: { lat: 45.46, lng: 9.19 },
  venice: { lat: 45.44, lng: 12.31 },
  chicago: { lat: 41.88, lng: -87.63 },
  seattle: { lat: 47.6, lng: -122.33 },
  vancouver: { lat: 49.28, lng: -123.12 },
  casablanca: { lat: 33.57, lng: -7.58 },
  rabat: { lat: 34.02, lng: -6.84 },
  oslo: { lat: 59.91, lng: 10.75 },
  copenhagen: { lat: 55.67, lng: 12.56 },
  helsinki: { lat: 60.17, lng: 24.94 },
  tokyo: { lat: 35.68, lng: 139.76 },
  beijing: { lat: 39.9, lng: 116.4 },
  shanghai: { lat: 31.23, lng: 121.47 },
  dubai: { lat: 25.2, lng: 55.27 },
  doha: { lat: 25.28, lng: 51.53 },
  andalusia: { lat: 37.38, lng: -5.98 },
  seville: { lat: 37.38, lng: -5.98 },
  "south of france": { lat: 43.6, lng: 3.9 },
  "middle east": { lat: 25.2, lng: 55.27 },
};

const CONTINENT_COORDS: Record<string, LatLng> = {
  africa: { lat: 1.0, lng: 21.0 },
  asia: { lat: 34.0, lng: 100.0 },
  europe: { lat: 54.0, lng: 15.0 },
  "north america": { lat: 45.0, lng: -100.0 },
  "south america": { lat: -15.0, lng: -60.0 },
  oceania: { lat: -25.0, lng: 140.0 },
};

// The dotted-world-map.png asset isn't a precise equirectangular projection, so a few
// small/thin countries land in open ocean when run through toXY() below. Pin those to
// their nearest actual landmass pixel (measured directly against the image).
const MANUAL_XY_OVERRIDES: Record<string, { x: number; y: number }> = {
  iceland: { x: 41.44, y: 27.28 },
  japan: { x: 84.0, y: 40.0 },
  "south africa": { x: 52.44, y: 76.79 },
  australia: { x: 86.38, y: 78.47 },
  "new zealand": { x: 91.31, y: 83.33 },
  ireland: { x: 44.75, y: 35.22 },
  vietnam: { x: 75.19, y: 55.95 },
  malaysia: { x: 76.44, y: 62.0 },
};

// Maps lat/lng onto the dotted-world-map.png background image (1600x1008 aspect ratio).
// Image coverage parameters:
// - Longitude: 0 deg lng is at 47.145%, 0.269879% per deg lng.
// - Latitude: 0 deg lat (Equator) is at 63.371%, -0.504064% per deg lat.
function toXY(coords: LatLng): { x: number; y: number } {
  const x = 0.269879 * coords.lng + 47.145259;
  const y = -0.504064 * coords.lat + 63.370879;
  return {
    x: Math.min(99, Math.max(1, Math.round(x * 100) / 100)),
    y: Math.min(99, Math.max(1, Math.round(y * 100) / 100)),
  };
}

export function countryToMapPosition(
  country?: string | null,
  continent?: string | null,
): { x: number; y: number } | undefined {
  if (country) {
    const key = country.trim().toLowerCase();
    const override = MANUAL_XY_OVERRIDES[key];
    if (override) return override;

    const exact = COUNTRY_COORDS[key];
    if (exact) return toXY(exact);

    for (const [k, coords] of Object.entries(COUNTRY_COORDS)) {
      if (key.includes(k) || k.includes(key)) {
        return MANUAL_XY_OVERRIDES[k] ?? toXY(coords);
      }
    }
  }

  const continentCoords = continent ? CONTINENT_COORDS[continent.trim().toLowerCase()] : undefined;
  if (continentCoords) return toXY(continentCoords);

  return undefined;
}


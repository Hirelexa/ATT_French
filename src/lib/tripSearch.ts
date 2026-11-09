import type { Trip } from "@/components/site/TripCard";
import { CATALOG_SLUG_TO_REGION, isCatalogTrip } from "@/lib/api";
import { normalizeContinent } from "@/lib/regions";

/**
 * Trip searcher (client request, Nov 2026): a visitor types a city or a
 * country; we show the trips that go there, and when the destination is not
 * in our catalogue we recommend similar trips (same country, then same
 * region). A small gazetteer maps cities/countries to a country and to one of
 * the five catalogue regions, so "Kyoto" finds the Japan trips and "Lisbon"
 * (no trip yet) suggests the other Mediterranean trips.
 */

const EU = "European Architecture";
const MED = "Mediterranean-European Architecture";
const AM = "America";
const AS = "Asia and Oceania";
const AF = "Africa and Middle East";

// country | region | aliases (comma separated)
const COUNTRIES = `
Finland|${EU}|suomi
Sweden|${EU}|sverige
Denmark|${EU}|danmark
Norway|${EU}|norge
Iceland|${EU}|
Netherlands|${EU}|holland,the netherlands,dutch,paises bajos,pays-bas
Belgium|${EU}|belgique,belgica
Luxembourg|${EU}|
Germany|${EU}|deutschland,alemania,allemagne
Austria|${EU}|osterreich
Switzerland|${EU}|suisse,schweiz,suiza
France|${EU}|francia
United Kingdom|${EU}|uk,england,scotland,wales,great britain,britain,reino unido
Ireland|${EU}|irlanda
Poland|${EU}|polska,polonia
Czech Republic|${EU}|czechia
Hungary|${EU}|
Estonia|${EU}|
Latvia|${EU}|
Lithuania|${EU}|
Russia|${EU}|
Spain|${MED}|espana,espagne,catalonia,catalunya
Portugal|${MED}|
Italy|${MED}|italia,italie
Greece|${MED}|grecia,grece
Malta|${MED}|
Croatia|${MED}|
Slovenia|${MED}|
Cyprus|${MED}|
Turkey|${MED}|turkiye,turquia
United States|${AM}|usa,us,united states of america,estados unidos
Canada|${AM}|
Mexico|${AM}|
Cuba|${AM}|
Brazil|${AM}|brasil,bresil
Argentina|${AM}|
Uruguay|${AM}|
Chile|${AM}|
Peru|${AM}|
Colombia|${AM}|
Ecuador|${AM}|
Bolivia|${AM}|
Paraguay|${AM}|
Venezuela|${AM}|
Costa Rica|${AM}|
Panama|${AM}|
Guatemala|${AM}|
Japan|${AS}|japon,nippon
China|${AS}|
Hong Kong|${AS}|
Taiwan|${AS}|
South Korea|${AS}|korea,corea
India|${AS}|
Sri Lanka|${AS}|
Nepal|${AS}|
Bangladesh|${AS}|
Singapore|${AS}|singapur
Indonesia|${AS}|
Malaysia|${AS}|
Thailand|${AS}|
Vietnam|${AS}|
Cambodia|${AS}|
Philippines|${AS}|
Australia|${AS}|
New Zealand|${AS}|
Morocco|${AF}|maroc,marruecos
Egypt|${AF}|egipto
Tunisia|${AF}|
Algeria|${AF}|
South Africa|${AF}|
Kenya|${AF}|
Tanzania|${AF}|
Senegal|${AF}|
Ethiopia|${AF}|
Ghana|${AF}|
Nigeria|${AF}|
United Arab Emirates|${AF}|uae,emirates,emiratos
Qatar|${AF}|
Saudi Arabia|${AF}|
Oman|${AF}|
Jordan|${AF}|
Israel|${AF}|
Lebanon|${AF}|
Iran|${AF}|
Kuwait|${AF}|
Bahrain|${AF}|
`;

// city: country
const CITIES = `
helsinki,espoo,jyvaskyla,seinajoki,turku,tampere,rovaniemi,muuratsalo:Finland
stockholm,gothenburg,malmo:Sweden
copenhagen,aarhus,humlebaek,louisiana:Denmark
oslo,bergen,stavanger:Norway
reykjavik:Iceland
amsterdam,rotterdam,utrecht,the hague,eindhoven,delft,groningen:Netherlands
brussels,antwerp,ghent,bruges,liege:Belgium
berlin,munich,hamburg,frankfurt,cologne,stuttgart,dessau,weimar,dusseldorf,leipzig,dresden,essen,weil am rhein,vitra:Germany
vienna,salzburg,innsbruck,graz:Austria
zurich,basel,geneva,lausanne,bern,lucerne,vals,chur,lugano,mendrisio:Switzerland
paris,lyon,marseille,nice,bordeaux,lille,nantes,toulouse,montpellier,strasbourg,arles,firminy,ronchamp,poissy,eveux,la tourette,cannes,aix-en-provence,avignon:France
london,manchester,liverpool,birmingham,edinburgh,glasgow,oxford,cambridge,bath:United Kingdom
dublin,cork:Ireland
warsaw,krakow,gdansk,wroclaw:Poland
prague,brno:Czech Republic
budapest:Hungary
tallinn:Estonia
riga:Latvia
vilnius:Lithuania
moscow,saint petersburg,st petersburg:Russia
barcelona,madrid,seville,sevilla,granada,cordoba,malaga,valencia,bilbao,san sebastian,donostia,girona,toledo,santiago de compostela,salamanca,palma,mallorca,ibiza,menorca,cadiz,zaragoza,andalusia,andalucia:Spain
lisbon,lisboa,porto,oporto,coimbra,braga,evora,faro,algarve:Portugal
rome,roma,milan,milano,venice,venezia,florence,firenze,turin,torino,naples,napoli,bologna,verona,genoa,genova,como,palermo,siena,matera:Italy
athens,thessaloniki,santorini,mykonos,crete:Greece
valletta:Malta
dubrovnik,split,zagreb:Croatia
ljubljana:Slovenia
istanbul,ankara,izmir,cappadocia:Turkey
new york,nyc,manhattan,brooklyn,chicago,los angeles,san francisco,seattle,boston,washington,miami,philadelphia,houston,dallas,detroit,phoenix,las vegas,new orleans,pittsburgh,fallingwater,taliesin,palm springs,san diego,portland,minneapolis,columbus:United States
vancouver,toronto,montreal,quebec,ottawa,calgary:Canada
mexico city,ciudad de mexico,guadalajara,oaxaca,merida,monterrey,cancun,puebla:Mexico
havana,la habana:Cuba
sao paulo,rio de janeiro,rio,brasilia,belo horizonte,inhotim,salvador,curitiba,porto alegre,recife:Brazil
buenos aires,cordoba argentina,rosario,mendoza,la plata:Argentina
montevideo,punta del este,colonia:Uruguay
santiago,valparaiso,patagonia,atacama:Chile
lima,cusco,cuzco,machu picchu,arequipa:Peru
bogota,medellin,cartagena:Colombia
quito:Ecuador
tokyo,kyoto,osaka,naoshima,kanazawa,hiroshima,nara,karuizawa,takamatsu,yokohama,kobe,sapporo,teshima:Japan
beijing,shanghai,shenzhen,guangzhou,chengdu,xian,hangzhou,suzhou,nanjing:China
hong kong:Hong Kong
taipei:Taiwan
seoul,busan:South Korea
delhi,new delhi,mumbai,bombay,chandigarh,ahmedabad,jaipur,agra,bangalore,kolkata,chennai,varanasi,udaipur:India
colombo:Sri Lanka
kathmandu:Nepal
dhaka:Bangladesh
singapore:Singapore
jakarta,bali,yogyakarta,batavia:Indonesia
kuala lumpur:Malaysia
bangkok,chiang mai:Thailand
hanoi,ho chi minh,saigon:Vietnam
siem reap,angkor,phnom penh:Cambodia
manila:Philippines
sydney,melbourne,brisbane,perth,canberra,adelaide:Australia
auckland,wellington,christchurch:New Zealand
marrakech,marrakesh,casablanca,rabat,fez,fes,tangier,tanger,chefchaouen,essaouira:Morocco
cairo,alexandria,luxor,aswan:Egypt
tunis:Tunisia
cape town,johannesburg,durban:South Africa
nairobi:Kenya
dakar:Senegal
dubai,abu dhabi,sharjah:United Arab Emirates
doha:Qatar
riyadh,jeddah,alula:Saudi Arabia
muscat:Oman
amman,petra:Jordan
tel aviv,jerusalem:Israel
beirut:Lebanon
tehran,isfahan,shiraz:Iran
`;

export function normalizeText(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

type Place = { country: string; region: string; matchedName: string; isCity: boolean };

const COUNTRY_REGION = new Map<string, string>();
const PLACE_INDEX = new Map<string, Place>();

for (const line of COUNTRIES.trim().split("\n")) {
  const [country, region, aliases] = line.split("|");
  COUNTRY_REGION.set(country, region);
  for (const name of [country, ...(aliases ? aliases.split(",") : [])]) {
    PLACE_INDEX.set(normalizeText(name), { country, region, matchedName: country, isCity: false });
  }
}
for (const line of CITIES.trim().split("\n")) {
  const [cities, country] = line.split(":");
  const region = COUNTRY_REGION.get(country) ?? "";
  for (const city of cities.split(",")) {
    const key = normalizeText(city);
    if (!PLACE_INDEX.has(key)) {
      PLACE_INDEX.set(key, { country, region, matchedName: city.trim(), isCity: true });
    }
  }
}

/** Resolves free text ("kyoto", "Lisboa", "trip to Japan") to a known place. */
export function resolvePlace(query: string): Place | null {
  const q = normalizeText(query);
  if (!q) return null;
  const exact = PLACE_INDEX.get(q);
  if (exact) return exact;
  // Longest known place name contained in the query ("architecture in kyoto").
  let best: [string, Place] | null = null;
  for (const entry of PLACE_INDEX) {
    const [key] = entry;
    if (key.length < 3) continue;
    if (new RegExp(`(^| )${key}( |$)`).test(q) && (!best || key.length > best[0].length)) {
      best = entry;
    }
  }
  return best ? best[1] : null;
}

/** Catalogue region of a trip ("European Architecture", "America", …). */
export function tripRegion(trip: Trip): string {
  return CATALOG_SLUG_TO_REGION.get(trip.slug) ?? normalizeContinent(trip.continent);
}

function tripText(trip: Trip): string {
  return normalizeText(
    [
      trip.destination,
      trip.country,
      trip.slug.replace(/-/g, " "),
      trip.intro ?? "",
      ...(trip.program ?? []).map((d) => `${d.title} ${d.body}`),
      ...(trip.highlights ?? []),
    ].join(" "),
  );
}

const countriesCache = new WeakMap<Trip, string[]>();

function tripCountries(trip: Trip): string[] {
  const cached = countriesCache.get(trip);
  if (cached) return cached;
  const text = normalizeText(`${trip.destination} ${trip.country} ${trip.slug.replace(/-/g, " ")}`);
  const found = new Set<string>();
  for (const [key, place] of PLACE_INDEX) {
    if (key.length < 3) continue;
    if (new RegExp(`(^| )${key}( |$)`).test(text)) found.add(place.country);
  }
  const list = [...found];
  countriesCache.set(trip, list);
  return list;
}

function isPast(trip: Trip): boolean {
  const s = (trip.status || "").toLowerCase();
  return s === "past" || s === "completed";
}

/** Open (dated) trips first, then catalogue trips, then the rest; past trips last. */
function rank(trip: Trip): number {
  if (isPast(trip)) return 3;
  if (!isCatalogTrip(trip) && (trip.departures?.length ?? 0) > 0) return 0;
  if (isCatalogTrip(trip)) return 1;
  return 2;
}

export type TripSearchResult = {
  query: string;
  place: Place | null;
  /** Trips that go to the searched destination. */
  matches: Trip[];
  /** Similar trips when nothing goes there (same country, then same region). */
  suggestions: Trip[];
  /** Why the suggestions were picked. */
  suggestionBasis: "country" | "region" | "featured" | null;
};

export function searchTrips(trips: Trip[], query: string, maxSuggestions = 4): TripSearchResult {
  const q = normalizeText(query);
  const place = resolvePlace(query);
  const empty: TripSearchResult = {
    query,
    place,
    matches: [],
    suggestions: [],
    suggestionBasis: null,
  };
  if (!q) return empty;

  const words = q.split(" ").filter((w) => w.length > 1);
  const byRank = (a: Trip, b: Trip) => rank(a) - rank(b);

  const matches = trips
    .filter((t) => {
      const text = tripText(t);
      if (words.every((w) => text.includes(w))) return true;
      return place ? tripCountries(t).includes(place.country) : false;
    })
    .sort(byRank);
  if (matches.length > 0) return { ...empty, matches };

  const live = trips.filter((t) => !isPast(t));
  if (place) {
    const sameCountry = live.filter((t) => tripCountries(t).includes(place.country)).sort(byRank);
    if (sameCountry.length > 0) {
      return {
        ...empty,
        suggestions: sameCountry.slice(0, maxSuggestions),
        suggestionBasis: "country",
      };
    }
    const sameRegion = live.filter((t) => tripRegion(t) === place.region).sort(byRank);
    if (sameRegion.length > 0) {
      return {
        ...empty,
        suggestions: sameRegion.slice(0, maxSuggestions),
        suggestionBasis: "region",
      };
    }
  }
  return {
    ...empty,
    suggestions: [...live].sort(byRank).slice(0, maxSuggestions),
    suggestionBasis: "featured",
  };
}

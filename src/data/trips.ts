import barcelona from "@/assets/trip-barcelona.jpg";
import tokyo from "@/assets/trip-tokyo.jpg";
import chicago from "@/assets/trip-chicago.jpg";
import brasilia from "@/assets/trip-brasilia.jpg";
import copenhagen from "@/assets/trip-copenhagen.jpg";
import marrakech from "@/assets/trip-marrakech.jpg";
import mexico from "@/assets/trip-mexico.jpg";
import porto from "@/assets/trip-porto.jpg";
import type { Trip } from "@/components/site/TripCard";

// Shared pool used for the trip-detail "hover a day, preview an image" effect.
export const GALLERY_IMAGES = [tokyo, barcelona, chicago, brasilia, copenhagen, marrakech, mexico, porto];

const CHINA_PROGRAM = [
  { date: "Oct 10", title: "Arrival in Beijing", body: "Arrival at Beijing Airport and independent transfer to the hotel (check-in from 2 pm). Welcome dinner featuring authentic Beijing cuisine, then free evening at the hotel." },
  { date: "Oct 11", title: "Beijing overview",   body: "Tiananmen Square and the Forbidden City in the morning, lunch overlooking Tiananmen, the Temple of Heaven in the afternoon, closing at the 798 Art District and the UCCA Center (OMA)." },
  { date: "Oct 12", title: "Beijing icons",      body: "Galaxy SOHO by Zaha Hadid, the CCTV Headquarters by OMA, then out to the Mutianyu Great Wall with lunch at The Brickyard; day ends at the Summer Palace." },
  { date: "Oct 13", title: "Hutongs → Xi'an",    body: "Walk through the Nanluoguxiang and Houhai hutongs with a Siheyuan visit, then the National Centre for the Performing Arts (Paul Andreu). High-speed train to Xi'an in the afternoon." },
  { date: "Oct 14", title: "Xi'an heritage",     body: "Terracotta Army Museum, buffet lunch, then the Giant Wild Goose Pagoda, a walk along the Xi'an City Wall and the Great Mosque. Evening dumpling dinner and Tang Dynasty music and dance show." },
  { date: "Oct 15", title: "Xi'an → Chengdu",    body: "Datang West Market, Xi'an University of Architecture and its Tile Museum, and a hands-on Dougong workshop. High-speed train to Chengdu in the evening." },
  { date: "Oct 16", title: "Chengdu",            body: "Chengdu Museum (Sutherland Hussey Harris), tea in People's Park, cycling on the Tianfu Greenway, the Luhu Eco-city and a stroll through the Kuanzhai Alleys." },
  { date: "Oct 17", title: "Chengdu → Shanghai", body: "Flight to Shanghai. Shanghai Urban Planning Exhibition Center at People's Square, Power Station of Art, Nanjing Road, and an evening walk along The Bund." },
  { date: "Oct 18", title: "Tradition & skyline",body: "Shikumen districts of Xintiandi and Tianzifang, Yuyuan Garden, Shanghai Old Street, then Pudong's Three Giants — Jin Mao, SWFC and Shanghai Tower — with the Top of Shanghai observation deck." },
  { date: "Oct 19", title: "Shanghai → Shenzhen",body: "High-speed train from Shanghai South to Shenzhen North, welcome by local guide and hotel check-in." },
  { date: "Oct 20", title: "Contemporary Shenzhen", body: "Museum of Contemporary Art and Urban Planning (Coop Himmelb(l)au), Pingshan Art Museum and Pingshan Library, closing with a stroll around Futian CBD and Ping An Finance Center." },
  { date: "Oct 21", title: "Shenzhen → Hong Kong", body: "Visit to a local Shenzhen architecture firm, high-speed train to Hong Kong West Kowloon. Bank of China Tower (I.M. Pei), HSBC Headquarters and Lee Garden Eight (Foster + Partners)." },
  { date: "Oct 22", title: "West Kowloon",       body: "M+ Museum (Herzog & de Meuron), Hong Kong Palace Museum, afternoon at leisure along the West Kowloon waterfront and the Xiqu Centre. Farewell dinner near Victoria Harbour." },
  { date: "Oct 23", title: "Hong Kong departure",body: "Free morning around the hotel, check-out and independent transfer to the airport for the flight home. End of the architectural journey through China." },
];

const CHINA_DETAIL = {
  intro:
    "A 14-day architectural journey from imperial Beijing to the futuristic skylines of Shanghai, Shenzhen and Hong Kong, with stops in Xi'an and Chengdu. Curated by architects, guided by locals, and paced for real dialogue with the buildings, studios and landscapes that shape contemporary China.",
  participants: "20 min",
  highlightsTag: "OMA · Zaha Hadid · Herzog & de Meuron · I.M. Pei · Foster + Partners",
  program: CHINA_PROGRAM,
  highlights: [
    "Private access to landmark buildings across six cities",
    "Hands-on Dougong bracket workshop in Xi'an",
    "Meetings with a local architecture firm in Shenzhen",
    "Top of Shanghai observation deck at Shanghai Tower",
    "Welcome dinner in Beijing and farewell dinner in Hong Kong",
  ],
  hotels: [
    "Beijing · 3 nights · The Pudi Hotel Beijing (4★) or similar",
    "Xi'an · 2 nights · Hilton Garden Inn Xi'an Bell Tower (4★) or similar",
    "Chengdu · 2 nights · Mercure Chengdu Chunxi Taikoo Li (4★) or similar",
    "Shanghai · 2 nights · Metropark Jichen Hotel Shanghai (4★) or similar",
    "Shenzhen · 2 nights · Jingju Hotel Shenzhen (4★) or similar",
    "Hong Kong · 2 nights · Eaton HK, Nathan Road (4★) or similar",
  ],
  bookingConditions: [
    "Booking deposit: € 550 plus optional add-ons, non-binding",
    "First payment by 10 June 2026: € 1.400",
    "Second payment by 10 July 2026: € 1.400",
    "Balance payment by 10 August 2026: € 1.400",
    "Payments in other currencies are subject to the exchange rate on the payment date",
  ],
  cancellation: [
    "More than 90 days before departure: no charge",
    "Between 90 and 60 days before departure: 30% of the price",
    "Between 59 and 30 days before departure: 60% of the price",
    "Less than 30 days before departure: 100% of the price",
  ],
  included: [
    "Itinerary and architect-guided visits as per the programme",
    "Tour leader accompanying the group throughout the trip",
    "Entrance fees for the visits listed in the programme",
    "13 nights in a double room with breakfast",
    "Private bus, train and internal flight transfers as per programme",
    "Welcome dinner in Beijing",
    "Dumpling dinner with Tang Dynasty music and dance show",
    "3 lunches",
    "Taxes and reservation fees (minimum 20 participants)",
  ],
  notIncluded: [
    "International flights",
    "Visa and entry taxes",
    "Meals and optional or non-listed excursions",
    "Tips for restaurants, hotels, drivers and guides",
    "Anything not explicitly listed under Included",
  ],
  addons: [
    "Single-room supplement · € 990",
    "Cancellation + luggage / assistance + medical insurance · € 150",
    "eSIM data plan · € 75",
    "Private airport transfers · on request",
  ],
};

// Real scheduled open travel packages — source: artchitectourstravel.com
export const TRIPS: Trip[] = [
  { slug: "china",             destination: "China",              country: "China",         image: tokyo,      month: "October",  dates: "10 — 23 October 2026",          price: "€ 4.750", status: "Open",      duration: "14 days", map: { x: 75.27, y: 45.27 }, ...CHINA_DETAIL },
  { slug: "japan",             destination: "Japan",              country: "Japan",         image: tokyo,      month: "February", dates: "Tradition + Contemporary",       price: "€ 4.580", status: "Completed", duration: "12 days", map: { x: 84.47, y: 45.12 } },
  { slug: "barcelona-uia",     destination: "Barcelona · UIA",    country: "Spain",         image: barcelona,  month: "June",     dates: "UIA Congress 2026",              price: "€ 1.900", status: "Sold out",  duration: "—",       map: { x: 47.73, y: 42.51 } },
  { slug: "milan-salone",      destination: "Milan · Salone",     country: "Italy",         image: porto,      month: "April",    dates: "Salone del Mobile 2026",         price: "€ 850",   status: "Completed", duration: "—",       map: { x: 49.63, y: 40.46 } },
  { slug: "south-france",      destination: "South of France",    country: "France",        image: mexico,     month: "November", dates: "27 — 31 October 2026",           price: "€ 1.400", status: "Open",      duration: "5 days",  map: { x: 48.2, y: 41.39 } },
  { slug: "finland-alvar-aalto-architecture", destination: "Finland · Aalto",    country: "Finland",       image: copenhagen, month: "September",dates: "Dates on request",               price: "€ 2.650", status: "Open",      duration: "8 days",  map: { x: 53.88, y: 33.04 } },
  { slug: "finland",           destination: "Finland · Aalto",    country: "Finland",       image: copenhagen, month: "September",dates: "Dates on request",               price: "€ 2.650", status: "Open",      duration: "8 days",  map: { x: 53.88, y: 33.04 } },
  { slug: "brazil-nye",        destination: "Brazil · NYE",       country: "Brazil",        image: brasilia,   month: "January",  dates: "New Year's Eve Edition",         price: "On request", status: "Completed", duration: "—",    map: { x: 34.21, y: 71.33 } },
  { slug: "chicago",           destination: "Chicago",            country: "USA",           image: chicago,    month: "July",     dates: "11 — 18 July 2026",              price: "On request", status: "Open",      duration: "8 days", map: { x: 23.5, y: 42.26 } },
  { slug: "morocco",           destination: "Casablanca & Rabat", country: "Morocco",       image: marrakech,  month: "December", dates: "Moroccan Architecture",          price: "On request", status: "Completed", duration: "—",    map: { x: 45.1, y: 46.45 } },
  { slug: "seattle-vancouver", destination: "Seattle & Vancouver",country: "USA · Canada",  image: chicago,    month: "August",   dates: "Pacific Northwest",              price: "On request", status: "Completed", duration: "9 days", map: { x: 14.09, y: 39.18 } },
  { slug: "andalusia",         destination: "Andalusia",          country: "Spain",         image: barcelona,  month: "March",    dates: "Seville · Cordoba · Granada",    price: "On request", status: "Completed", duration: "—",    map: { x: 45.53, y: 44.53 } },
  { slug: "venice-2025",       destination: "Venice Biennale",    country: "Italy",         image: porto,      month: "May",      dates: "Biennale 2025",                  price: "On request", status: "Completed", duration: "4 days", map: { x: 50.47, y: 40.47 } },
  { slug: "venice-2024",       destination: "Venice · Arte",      country: "Italy",         image: porto,      month: "—",        dates: "Biennale Arte 2024",             price: "On request", status: "Completed", duration: "—",    map: { x: 50.47, y: 40.47 } },
  { slug: "milan-2024",        destination: "Milan · Design",     country: "Italy",         image: tokyo,      month: "—",        dates: "Architecture & Design 2024",     price: "On request", status: "Completed", duration: "—",    map: { x: 49.63, y: 40.46 } },
  { slug: "oslo",              destination: "Oslo",               country: "Norway",        image: copenhagen, month: "—",        dates: "Norwegian Architecture",         price: "On request", status: "Completed", duration: "—",    map: { x: 50.05, y: 33.17 } },
  { slug: "qatar-emirates",    destination: "Qatar & Emirates",   country: "Middle East",   image: marrakech,  month: "—",        dates: "Doha · Dubai · Abu Dhabi",       price: "On request", status: "Completed", duration: "—",    map: { x: 62.06, y: 50.67 } },
  { slug: "venice-workshop",   destination: "Venice · Workshop",  country: "Italy",         image: mexico,     month: "—",        dates: "Urban Workshop 2023",            price: "On request", status: "Completed", duration: "—",    map: { x: 50.47, y: 40.47 } },
  { slug: "copenhagen-study",  destination: "Copenhagen · Study", country: "Denmark",       image: chicago,    month: "—",        dates: "Study Trip 2023",                price: "On request", status: "Completed", duration: "—",    map: { x: 50.53, y: 35.31 } },
];

export function getTrip(slug: string) {
  return TRIPS.find(
    (t) => t.slug === slug || slug.startsWith(t.slug) || t.slug.startsWith(slug) || t.slug.split("-")[0] === slug.split("-")[0]
  );
}
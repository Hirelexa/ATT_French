# Artchitectours — Architectural Travel Portal
## Comprehensive Project Documentation

---

## 1. Executive Summary

**Artchitectours** is a specialized travel agency and architectural tour portal founded in 2005. The platform facilitates curated, architect-led journeys, educational programs, and custom corporate tours across the globe.

This application is built with **TanStack Start (SSR)**, **React 19**, **TanStack Router**, **Tailwind CSS v4**, and **Vite 8**. It adheres to a distinctive **editorial architectural grid design system** (warm paper backgrounds, crisp black borders, high-contrast coral accents, and monospace typography) inspired by modernist architectural blueprints and publications.

---

## 2. Technology Stack & Architecture

### Core Technologies

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [TanStack Start](https://tanstack.com/start) (`@tanstack/react-start`) | Full-stack React framework with SSR, Nitro runtime, and Server Functions |
| **Routing** | [TanStack Router](https://tanstack.com/router) (`@tanstack/react-router`) | Type-safe, file-based routing with loaders, search params, and SSR support |
| **State & Cache** | [TanStack Query](https://tanstack.com/query) (`@tanstack/react-query`) | Server state caching, background invalidation, and data synchronization |
| **UI Library** | React 19 (`react`, `react-dom`) | Modern component model with automatic compiler optimizations |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) + `@tailwindcss/vite` | Modern CSS engine with `@theme` design tokens and zero-runtime CSS |
| **Primitives** | [Radix UI](https://www.radix-ui.com) | Accessible headless components (Dialog, Tabs, Accordion, Popover, etc.) |
| **Icons** | [Lucide React](https://lucide.dev) | Crisp geometric iconography |
| **Payments** | [Stripe.js](https://stripe.com) (`@stripe/react-stripe-js`, `@stripe/stripe-js`) | Secure credit card and bank payment processing |
| **Realtime** | Server-Sent Events (`EventSource`) | Live CRM synchronization pushing changes instantly to the client |
| **Build & Tooling** | [Vite 8](https://vitejs.dev), [Nitro](https://nitro.unjs.io), TypeScript 5.8 | High-speed ESM bundling and server runtime |

---

## 3. Project Directory Structure

```text
artchitectours-grid-journey/
├── public/                      # Static assets (favicons, manifest, icons)
├── src/
│   ├── assets/                  # Images, banners, world map graphics, tour photos
│   ├── components/
│   │   ├── site/                # Brand-specific architectural domain components
│   │   │   ├── CalendarGrid.tsx       # 12-month interactive tour departure matrix
│   │   │   ├── CTAButton.tsx          # Consistent editorial CTA buttons
│   │   │   ├── Footer.tsx             # Brand footer with links and legal notes
│   │   │   ├── HeaderMarquee.tsx      # Ticker marquee top strip
│   │   │   ├── HeroLayout.tsx         # Standardized hero section for editorial pages
│   │   │   ├── Logo.tsx               # SVG Artchitectours responsive brand mark
│   │   │   ├── MapHighlightContext.tsx # Shared state for map & calendar hover interactions
│   │   │   ├── MapSection.tsx         # Dotted world map with plotted tour coordinates
│   │   │   ├── PageFrame.tsx          # Main layout wrapper (Marquee + Vertical Nav + Footer)
│   │   │   ├── ReviewsSection.tsx     # Client testimonials & Google reviews carousel/grid
│   │   │   ├── TripCard.tsx           # Reusable trip card with badge & meta
│   │   │   ├── TripDetailTabs.tsx     # Tabbed interface for trip itinerary/details
│   │   │   ├── TripGridDetail.tsx     # 3-column reference trip detail layout
│   │   │   └── VerticalNav.tsx        # Collapsible right-hand vertical navigation sidebar
│   │   └── ui/                  # Radix UI primitives (button, dialog, input, etc.)
│   ├── data/
│   │   └── trips.ts             # Static fallback dataset of worldwide trips and itineraries
│   ├── hooks/
│   │   └── use-mobile.tsx       # Viewport breakpoint detection hook
│   ├── lib/
│   │   ├── api.ts               # API clients, TanStack server functions, CMS endpoints
│   │   ├── auth.ts              # Customer authentication state, JWT storage, register/login
│   │   ├── error-capture.ts     # SSR error capture utilities
│   │   ├── error-page.ts        # Catastrophic SSR error fallback page renderer
│   │   ├── lovable-error-reporting.ts # Client & boundary error reporting
│   │   ├── mapCoordinates.ts    # Longitude/Latitude projection onto dotted map asset
│   │   ├── realtime.ts          # Server-Sent Events (SSE) subscription listener
│   │   ├── regions.ts           # Regional grouping (Europe, Americas, Asia, etc.)
│   │   ├── sanitizeProgramText.ts # Markup stripping and paragraph sanitization
│   │   ├── usePageZoom.ts       # Page zoom adaptation helper
│   │   └── utils.ts             # Tailwind class merger (clsx + twMerge)
│   ├── routes/                  # File-based routes (TanStack Router)
│   │   ├── __root.tsx           # App root shell, HTML head, global scripts, realtime listener
│   │   ├── index.tsx            # Home page (Hero, Interactive World Map, Calendar Matrix)
│   │   ├── destinations.tsx     # Regional destination catalog with count badges
│   │   ├── trips.index.tsx      # All trips catalog grouped by region
│   │   ├── trips.next-departures.tsx # Filtered open departures with price badges
│   │   ├── trips.$slug.tsx      # Comprehensive 3-column trip detail view
│   │   ├── trips.tsx            # Trips layout outlet wrapper
│   │   ├── book.$slug.tsx       # Booking & payment checkout flow (Stripe Elements)
│   │   ├── create-trip.tsx      # Custom trip builder & interactive trip configurator
│   │   ├── about.tsx            # About Us, Mission, CSR initiatives, and Reviews
│   │   ├── contact.tsx          # Contact form, passport program, newsletter, social links
│   │   ├── services.tsx         # Educational, custom, and corporate travel services
│   │   ├── login.tsx            # Customer sign-in page
│   │   └── register.tsx         # Customer registration page (password rules validation)
│   ├── routeTree.gen.ts         # Auto-generated TanStack Router tree
│   ├── router.tsx               # Router factory configuration
│   ├── server.ts                # TanStack Start SSR server entry & error handling
│   ├── start.ts                 # Start instance with CSRF and error middlewares
│   └── styles.css               # Design tokens, OKLCH color palette, and custom animations
├── package.json                 # Project dependencies and npm scripts
├── tsconfig.json                # TypeScript compiler configuration
└── vite.config.ts               # Vite configuration with TanStack Start plugin
```

---

## 4. Design System & Aesthetics

The application implements a unique architectural publication aesthetic:

- **Color Palette (OKLCH)**:
  - `--paper`: Warm off-white background (`oklch(0.985 0.004 90)`).
  - `--ink`: Deep charcoal / near black (`oklch(0.14 0 0)`).
  - `--coral`: Signature high-energy red-orange (`oklch(0.68 0.19 32)` / `#FF5A4E`).
  - `--paleblue`: Subdued blueprint blue highlight (`oklch(0.90 0.04 235)`).
- **Typography**: `JetBrains Mono` across headers, tickers, metadata, and body copy to convey technical precision.
- **Visual Structure**: 1px sharp solid black borders, uppercase micro-typography, high-contrast badges, continuous marquee tickers, and responsive grid layouts.
- **Collapsible Vertical Navigation**: Persistent right-side vertical sidebar with multi-level hierarchical sub-navigation and smooth collapse/expand states saved to `localStorage`.

---

## 5. Key Routes & User Flows

```mermaid
flowchart TD
    A[Home Page /] --> B[Destinations /destinations]
    A --> C[All Trips /trips]
    A --> D[Next Departures /trips/next-departures]
    A --> E[Interactive World Map]
    A --> F[Calendar Matrix Grid]
    
    B --> C
    E --> G[Trip Detail /trips/:slug]
    F --> G
    C --> G
    D --> G
    
    G --> H[Book Trip /book/:slug]
    G --> I[Create / Customize Trip /create-trip]
    
    H --> J{Is Logged In?}
    J -- No --> K[Login /login or Register /register]
    K --> H
    J -- Yes --> L[Stripe Card or Bank Checkout]
    L --> M[Booking Confirmation]
    
    A --> N[About Us /about]
    A --> O[Travel Services /services]
    A --> P[Contact & Newsletter /contact]
```

### Route Breakdown

1. **Home (`/`)**:
   - Dynamic full-width architectural hero section with CMS-driven headline.
   - Interactive World Map: Plots trips accurately using geographical centroids with bidirectional hover syncing.
   - 12-Month Calendar Grid: Interactive departure matrix highlighting scheduled open packages and proposed future routes.

2. **Destinations (`/destinations`)**:
   - Aggregates destinations into 5 worldwide regions (European Architecture, Mediterranean, America, Asia & Oceania, Africa & Middle East).
   - Shows trip count badges and direct deep links into filtered trip views.

3. **Trips Catalog (`/trips` & `/trips/next-departures`)**:
   - Numbered regional sections displaying trip cards with price, date ranges, and category tags.
   - `/trips/next-departures` presents a focused layout for immediately bookable trips with floating pill badges.

4. **Trip Detail (`/trips/$slug`)**:
   - **Column 1 (Sidebar)**: Hero photo, status, duration, departure selector, pricing details, and "Register to this trip" CTA button.
   - **Column 2 (Main Itinerary Tabs)**:
     - **Program**: Day-by-day architectural itinerary with hoverable thumbnail preview triggers.
     - **Highlights**: Curated landmarks, architectural studio visits, and exclusive access points.
     - **Hotels**: Selected boutique & design hotels with star ratings.
     - **Price / Terms**: Included vs. not included amenities, booking policies, and cancellation conditions.
     - **Add-ons**: Optional excursions and extensions.
   - **Column 3 (Visual Gallery)**: Dynamic image gallery highlighting landmarks for the active day or general tour.
   - **Related Departures**: Grid of other upcoming trips.

5. **Booking Flow (`/book/$slug`)**:
   - Gated by authentication (prompts user to sign in or register).
   - Pre-fills traveler details, selected departure dates, and tour IDs.
   - Integrated Stripe Elements supporting credit cards and bank transfers.
   - Real-time order creation and payment confirmation via backend API.

6. **Create & Customize Trip (`/create-trip`)**:
   - Allows users to select any architectural destination and explore/configure dates, hotels, and custom travel options.

7. **About Us (`/about`)**:
   - Agency history since 2005, team of practicing architects, global network of local partners.
   - Key statistics (50+ countries visited, 20,000+ clients/year).
   - Corporate Social Responsibility (CSR) section featuring UNICEF partnership, CO₂ offset initiatives, and local community projects.
   - Client reviews and Google rating highlights.

8. **Travel Services (`/services`)**:
   - Overview of 3 core offerings: Educational Group Trips, Thematic Custom Itineraries, and Corporate Journeys for firms and associations.

9. **Contact & Community (`/contact`)**:
   - Inquiries form synced directly to backend CRM and Brevo marketing database.
   - Artchitectours Passport loyalty discount program (tiered discounts based on number of trips).
   - Newsletter subscription form.
   - Global contact numbers (Spain, USA, UK, France, Mexico, Brazil).

10. **Authentication (`/login` & `/register`)**:
    - Client-side validation enforcing password complexity (minimum 8 characters, uppercase, lowercase, numbers).
    - JWT token persistence with automatic redirection back to booking flows.

---

## 6. Backend Integration & API Architecture

The application communicates with microservices via TanStack Server Functions and direct REST endpoints.

### Environment Configuration (`.env`)

```ini
# WeTravel Service (Tours, bookings, site stats, CMS pages)
VITE_API_BASE_URL=http://localhost:8000/we-travel/api/v1
# Tours Service (Destinations catalog)
VITE_TOURS_API_BASE_URL=http://localhost:8000/tours/api
# Trip Service (Inquiries & Newsletter)
VITE_TRIP_API_BASE_URL=http://localhost:8000/api/v1/trip
# Brevo Integration (Marketing & contact sync)
VITE_BREVO_API_BASE_URL=http://localhost:8000/brevo/api/v1
# Auth Service (Customer JWT Authentication)
VITE_AUTH_API_BASE_URL=http://localhost:8000
# Stripe Publishable Key
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### API Service Mapping

```text
Frontend Client (TanStack Start / React)
   │
   ├──> Server Functions (createServerFn)
   │       ├── fetchTrips() ──────────────> GET  /we-travel/api/v1/public/tours
   │       ├── fetchTrip(slug) ───────────> GET  /we-travel/api/v1/public/tours/:slug
   │       ├── fetchDestinations() ───────> GET  /we-travel/api/v1/public/destinations
   │       ├── fetchSiteStats() ──────────> GET  /we-travel/api/v1/site-stats
   │       ├── fetchReviews() ────────────> GET  /we-travel/api/v1/site-reviews
   │       ├── fetchCmsPage(slug) ────────> GET  /we-travel/api/v1/cms/pages/:slug
   │       ├── fetchCmsForm(key) ─────────> GET  /we-travel/api/v1/cms/forms/:key
   │       ├── createBooking() ───────────> POST /we-travel/api/v1/public/bookings
   │       ├── confirmBookingPayment() ───> POST /we-travel/api/v1/public/bookings/confirm-payment
   │       ├── createInquiry() ───────────> POST /api/v1/trip/inquiries ──> Brevo Contact Sync
   │       └── subscribeNewsletter() ─────> POST /api/v1/trip/newsletter ─> Brevo Contact Sync
   │
   ├──> Auth Client (auth.ts)
   │       ├── register() ────────────────> POST /api/v1/auth/register
   │       ├── login() ───────────────────> POST /api/v1/auth/token
   │       └── getUser() ─────────────────> GET  /api/v1/auth/me
   │
   └──> Realtime Stream (realtime.ts)
           └── Server-Sent Events (SSE) ──> GET  /we-travel/realtime/stream
                   └─> Auto-invalidates router cache on trip/booking updates
```

---

## 7. Realtime Synchronization & Resiliency

1. **Live Updates via Server-Sent Events**:
   - Listens to events such as `trip.created`, `trip.updated`, `booking.created`, `availability.updated`, and `review.updated`.
   - On receiving an event, `router.invalidate()` is triggered, updating the UI instantaneously without requiring a full page refresh.
2. **Robust Offline & Fallback Handling**:
   - If the remote backend is temporarily unavailable or during initial setup, the frontend automatically falls back to curated static datasets (`src/data/trips.ts`) and default marketing copy.
3. **SSR Resiliency**:
   - `src/server.ts` and `src/start.ts` intercept unhandled exceptions and render an inline error page to prevent server crashes.

---

## 8. Development & Build Commands

### Prerequisites
- Node.js 20+ (or Bun)
- npm, yarn, or bun package manager

### Available Scripts

```bash
# Install dependencies
npm install

# Start local development server (with Vite HMR)
npm run dev

# Run TypeScript type check and production build
npm run build

# Preview production build locally
npm run preview

# Run ESLint validation
npm run lint

# Format code with Prettier
npm run format
```

---

## 9. Key Architectural Best Practices in Codebase

- **No Hardcoded Map Coordinates**: Trip locations are dynamically projected onto the world map canvas based on country, city, and continent coordinates.
- **Strict Separation of Concerns**: Headless Radix components for accessibility, domain components for editorial presentation, and pure utilities for data manipulation.
- **Sanitized Rich Content**: Custom formatting and HTML sanitization in `sanitizeProgramText.ts` to prevent XSS while allowing rich editorial copy in tour itineraries.
- **Optimized SEO Meta Tags**: Dynamic OpenGraph, Twitter Cards, and canonical descriptions rendered on all routes via TanStack Route `head` definitions.

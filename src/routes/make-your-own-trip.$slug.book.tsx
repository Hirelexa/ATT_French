import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, notFound, useNavigate, useRouter } from "@tanstack/react-router";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { PageFrame } from "@/components/site/PageFrame";
import { MotCalendarPicker } from "@/components/site/MotCalendarPicker";
import { getToken, getUser } from "@/lib/auth";
import {
  fetchMotTrip,
  fetchMotAvailableDates,
  computeAvailableDatesForTrip,
  searchMotHotels,
  searchMotFlights,
  searchMotAirports,
  requestMotQuote,
  createMotBooking,
  confirmMotPayment,
  type MotTrip,
  type MotQuoteResponse,
  type MotHotelResult,
  type MotFlightResult,
  type MotFlightSearchResult,
  type MotAirport,
  type MotFlightPaxInput,
  type MotCheckoutResponse,
} from "@/lib/api";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string);

export const Route = createFileRoute("/make-your-own-trip/$slug/book")({
  staleTime: 0,
  gcTime: 0,
  loader: async ({ params }) => {
    const trip = await fetchMotTrip(params.slug);
    if (!trip) throw notFound();
    const currentYear = new Date().getFullYear();
    const dates = await fetchMotAvailableDates(params.slug, currentYear).catch(() => null);
    let availableDates = dates?.available_dates ?? [];
    if (!availableDates.length) {
      availableDates = computeAvailableDatesForTrip(trip);
    }
    return { trip, availableDates };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `Book ${loaderData.trip.title} — Artchitectours`
          : "Book — Artchitectours",
      },
    ],
  }),
  component: BookPage,
});

const STEPS = [
  "Package & dates",
  "Travellers",
  "Hotels",
  "Add-ons",
  "Flights",
  "Review",
  "Payment",
] as const;

type Traveller = {
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  passport_number?: string;
};

function money(n: number, ccy: string) {
  return `${ccy} ${Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function BookPage() {
  return (
    <Elements stripe={stripePromise}>
      <BookInner />
    </Elements>
  );
}

function BookInner() {
  const { trip, availableDates } = Route.useLoaderData() as {
    trip: MotTrip;
    availableDates: string[];
  };
  const navigate = useNavigate();
  const router = useRouter();
  const stripe = useStripe();
  const elements = useElements();
  const currentUser = getUser();

  const packages = trip.packages ?? [];
  const [step, setStep] = useState(0);
  const [startDate, setStartDate] = useState("");
  const [numPax, setNumPax] = useState(trip.min_pax || 2);
  const [rooms, setRooms] = useState({ single: 0, double: 0, twin: 0 });
  const [wantsPreNight, setWantsPreNight] = useState(false);
  const [preNightDate, setPreNightDate] = useState("");
  // Package-level selection: the chosen package's price becomes the per-person
  // land base. Auto-selects the only/first package so pricing is never ambiguous.
  const [packageId, setPackageId] = useState<string>(packages[0]?.id ?? "");
  const selectedPackage = packages.find((p) => p.id === packageId) ?? null;
  // Full payment now, or deposit-per-person now + the rest on the schedule.
  const [paymentPlan, setPaymentPlan] = useState<"deposit" | "full">("deposit");
  const depositPerPerson = selectedPackage?.deposit_amount ?? trip.deposit_per_person ?? 0;
  // Extend / reduce the trip by up to `duration_flex_days` nights.
  const flexNights = trip.duration_flex_days ?? 0;
  const [durationAdjust, setDurationAdjust] = useState(0);
  const perNightRate = trip.extra_night_land_price_per_person ?? 0;

  const [travellers, setTravellers] = useState<Traveller[]>(() => {
    const list: Traveller[] = Array.from({ length: trip.min_pax || 2 }, () => ({
      first_name: "",
      last_name: "",
    }));
    if (currentUser) {
      list[0] = {
        first_name: currentUser.first_name ?? "",
        last_name: currentUser.last_name ?? "",
        email: currentUser.email ?? "",
      };
    }
    return list;
  });
  const [buyer, setBuyer] = useState({
    name: currentUser
      ? `${currentUser.first_name ?? ""} ${currentUser.last_name ?? ""}`.trim()
      : "",
    email: currentUser?.email ?? "",
    phone: "",
  });

  const [hotelResults, setHotelResults] = useState<Record<string, MotHotelResult[]>>({});
  const [selectedHotels, setSelectedHotels] = useState<Record<string, MotHotelResult>>({});
  const [hotelLoading, setHotelLoading] = useState<string | null>(null);

  const [addonQty, setAddonQty] = useState<Record<string, number>>(() =>
    Object.fromEntries(trip.addons.filter((a) => a.is_default).map((a) => [a.id, 1])),
  );

  // How the customer wants flights handled:
  //  own         – books their own, nothing to do here
  //  recommended – picks a live offer we book (adds the €80 + 2.5% fee)
  //  arrange     – sends requirements to our team to arrange manually
  const [flightMode, setFlightMode] = useState<"own" | "recommended" | "arrange">("own");
  const flightNeeded = flightMode !== "own";
  const [flightNotes, setFlightNotes] = useState("");
  const [flightFrom, setFlightFrom] = useState<MotAirport | null>(null);
  const [flightTo, setFlightTo] = useState<MotAirport | null>(null);
  const [flightDepart, setFlightDepart] = useState("");
  const [flightReturn, setFlightReturn] = useState("");
  const [flightOneWay, setFlightOneWay] = useState(false);
  const [flightDirectOnly, setFlightDirectOnly] = useState(false);
  const [flightLowCost, setFlightLowCost] = useState(true);
  const [flightPax, setFlightPax] = useState<MotFlightPaxInput>({
    adults: 1,
    children: 0,
    youths: 0,
    infants: 0,
    adult_residents: 0,
    child_residents: 0,
    youth_residents: 0,
    infant_residents: 0,
  });
  // raw text typed into the From/To pickers, kept so search still works even if
  // the airport-autocomplete lookup returns nothing (server offline / stale):
  // a bare 3-letter code is accepted as-is, a city name is resolved on submit.
  const [flightFromDraft, setFlightFromDraft] = useState("");
  const [flightToDraft, setFlightToDraft] = useState("");
  const [flightSearch, setFlightSearch] = useState<MotFlightSearchResult | null>(null);
  const [selectedFlight, setSelectedFlight] = useState<MotFlightResult | null>(null);
  const [flightLoading, setFlightLoading] = useState(false);
  const [flightError, setFlightError] = useState<string | null>(null);

  // Turn "picked airport OR typed text" into a usable airport.
  const resolveAirport = async (
    picked: MotAirport | null,
    draft: string,
  ): Promise<MotAirport | null> => {
    if (picked) return picked;
    const t = (draft || "").trim();
    if (!t) return null;
    if (/^[a-z]{3}$/i.test(t)) return { iata: t.toUpperCase(), name: t.toUpperCase() };
    try {
      const list = await searchMotAirports(t);
      return list.find((a) => !a.is_train_or_bus) ?? list[0] ?? null;
    } catch {
      return null;
    }
  };

  // "To" defaults to the trip's first destination city; "Depart" to the trip start.
  // Trip names are often multi-city ("Marseille, Firminy & Ronchamp"), so try each
  // token until the airport lookup returns a hit.
  useEffect(() => {
    const raw = `${trip.destination || ""} ${trip.country || ""}`.trim();
    if (!raw) return;
    const tokens = raw
      .split(/[,/&]|\band\b/i)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2);
    const tries = tokens.length ? tokens : [raw];
    let cancelled = false;
    (async () => {
      for (const t of tries) {
        try {
          const list = await searchMotAirports(t);
          const pick =
            list.find((a) => !a.is_train_or_bus && (a.is_city || a.iata.length === 3)) ??
            list.find((a) => !a.is_train_or_bus) ??
            list[0];
          if (!cancelled && pick) {
            setFlightTo((cur) => cur ?? pick);
            return;
          }
        } catch {
          /* keep trying the next token */
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [trip.destination, trip.country]);

  useEffect(() => {
    if (startDate && !flightDepart) setFlightDepart(startDate);
  }, [startDate, flightDepart]);

  useEffect(() => {
    setFlightPax((p) => ({ ...p, adults: Math.max(1, numPax) }));
  }, [numPax]);

  const [discountCode, setDiscountCode] = useState("");
  const [quote, setQuote] = useState<MotQuoteResponse | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<"card" | "bank">("card");
  // Consent to auto-charge the card for the scheduled installments.
  const [agreeAutoCharge, setAgreeAutoCharge] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<MotCheckoutResponse | null>(null);

  // keep traveller list length in sync with pax
  useEffect(() => {
    setTravellers((prev) => {
      const next = [...prev];
      while (next.length < numPax) next.push({ first_name: "", last_name: "" });
      next.length = numPax;
      return next;
    });
  }, [numPax]);

  // The extend/reduce-trip delta is applied to the LAST city's stay so the
  // hotel search and the quote agree on how many nights to price there.
  const lastCity = trip.city_nights[trip.city_nights.length - 1]?.city;
  const nightsByCity = useMemo(
    () =>
      Object.fromEntries(
        trip.city_nights.map((c) => [
          c.city,
          Math.max(1, c.nights + (c.city === lastCity ? durationAdjust : 0)),
        ]),
      ),
    [trip.city_nights, lastCity, durationAdjust],
  );

  // live server quote
  const quoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!startDate) return;
    if (quoteTimer.current) clearTimeout(quoteTimer.current);
    quoteTimer.current = setTimeout(async () => {
      try {
        setQuoteError(null);
        const q = await requestMotQuote({
          slug: trip.slug,
          start_date: startDate,
          num_pax: numPax,
          room_selection: rooms,
          wants_pre_night: wantsPreNight,
          pre_night_date: wantsPreNight && preNightDate ? preNightDate : undefined,
          selected_addons: Object.entries(addonQty)
            .filter(([, q]) => q > 0)
            .map(([addon_id, quantity]) => ({ addon_id, quantity })),
          selected_hotels: Object.values(selectedHotels).map((h) => {
            const city = Object.keys(selectedHotels).find((k) => selectedHotels[k] === h) ?? "";
            return {
              city,
              hotel_id: h.hotel_id,
              name: h.name,
              nights: nightsByCity[city] ?? 1,
              price_per_night: h.price_per_night,
              image_url: h.image_url,
              stars: h.stars,
            };
          }),
          selected_flight: selectedFlight
            ? {
                offer_id: selectedFlight.offer_id ?? selectedFlight.flight_ref,
                provider: selectedFlight.provider,
                total_price: Number(selectedFlight.total_price ?? selectedFlight.price ?? 0),
                summary: selectedFlight.summary,
              }
            : null,
          flight_needed: flightNeeded,
          flight_mode: flightMode,
          selected_package_id: packageId || undefined,
          duration_adjust_nights: durationAdjust || undefined,
          payment_plan: paymentPlan,
          discount_code: discountCode || undefined,
        });
        setQuote(q);
      } catch (e) {
        setQuote(null);
        setQuoteError(e instanceof Error ? e.message : "Could not price this trip.");
      }
    }, 350);
    return () => {
      if (quoteTimer.current) clearTimeout(quoteTimer.current);
    };
  }, [
    trip.slug,
    startDate,
    numPax,
    rooms,
    wantsPreNight,
    preNightDate,
    addonQty,
    selectedHotels,
    selectedFlight,
    flightNeeded,
    flightMode,
    packageId,
    durationAdjust,
    paymentPlan,
    discountCode,
    nightsByCity,
  ]);

  const loadHotels = async (city: string) => {
    if (!startDate) return;
    setHotelLoading(city);
    try {
      const checkin = startDate;
      const checkout = new Date(new Date(startDate).getTime() + (nightsByCity[city] ?? 1) * 864e5)
        .toISOString()
        .slice(0, 10);
      const list = await searchMotHotels({
        slug: trip.slug,
        city,
        checkin,
        checkout,
        guests: numPax,
        rooms: Math.max(1, rooms.single + rooms.double + rooms.twin),
      });
      setHotelResults((p) => ({ ...p, [city]: list }));
    } catch {
      setHotelResults((p) => ({ ...p, [city]: [] }));
    } finally {
      setHotelLoading(null);
    }
  };

  const runFlightSearch = async () => {
    setFlightError(null);
    setSelectedFlight(null);

    const from = await resolveAirport(flightFrom, flightFromDraft);
    const to = await resolveAirport(flightTo, flightToDraft);
    if (!from || !to || !flightDepart) {
      setFlightError(
        !flightDepart
          ? "Pick a departure date."
          : !from
            ? "Enter a valid From airport (city name or 3-letter code)."
            : "Enter a valid To airport (city name or 3-letter code).",
      );
      return;
    }
    if (from !== flightFrom) setFlightFrom(from);
    if (to !== flightTo) setFlightTo(to);
    const legs = [{ origin: from.iata, destination: to.iata, departure_date: flightDepart }];

    setFlightLoading(true);
    try {
      const res = await searchMotFlights({
        legs,
        pax: flightPax,
        return_date: !flightOneWay && flightReturn ? flightReturn : undefined,
        one_way: flightOneWay,
        direct_only: flightDirectOnly,
        low_cost: flightLowCost,
      });
      setFlightSearch(res);
    } catch (e) {
      setFlightSearch({ flights: [], alternatives: [], message: null, search_id: null });
      setFlightError(e instanceof Error ? e.message : "Flight search failed.");
    } finally {
      setFlightLoading(false);
    }
  };

  const setPax = (k: keyof MotFlightPaxInput, v: number) =>
    setFlightPax((p) => {
      const next = { ...p, [k]: Math.max(0, v) };
      // residents can't exceed the head-count of their band
      next.adult_residents = Math.min(next.adult_residents ?? 0, next.adults);
      next.child_residents = Math.min(next.child_residents ?? 0, next.children ?? 0);
      next.youth_residents = Math.min(next.youth_residents ?? 0, next.youths ?? 0);
      next.infant_residents = Math.min(next.infant_residents ?? 0, next.infants ?? 0);
      if (next.adults < 1) next.adults = 1;
      return next;
    });

  const canNext = () => {
    if (step === 0)
      return (
        !!startDate &&
        numPax >= trip.min_pax &&
        numPax <= trip.max_pax &&
        (packages.length === 0 || !!packageId)
      );
    if (step === 1) {
      const bName = (
        buyer.name.trim() || `${travellers[0]?.first_name || ""} ${travellers[0]?.last_name || ""}`
      ).trim();
      const bEmail = (buyer.email.trim() || travellers[0]?.email?.trim() || "").trim();
      return (
        bName.length >= 2 &&
        bEmail.length >= 3 &&
        bEmail.includes("@") &&
        travellers.every(
          (t, i) =>
            (t.first_name.trim().length >= 1 || (i === 0 && !!bName)) &&
            (t.last_name.trim().length >= 1 || (i === 0 && !!bName)),
        )
      );
    }
    if (step === 2) return trip.city_nights.every((c) => selectedHotels[c.city]);
    // "Please arrange flights for me" — the team needs at least a route and a
    // departure date to work from; everything else (return, notes) is optional.
    if (step === 4 && flightMode === "arrange") {
      const fromOk = !!(flightFrom?.iata || flightFromDraft.trim());
      const toOk = !!(flightTo?.iata || flightToDraft.trim());
      return fromOk && toOk && !!flightDepart;
    }
    return true;
  };

  // "Please arrange flights for me" — turn everything the customer entered on the
  // form into a single tidy request the ops team receives on the booking.
  const composeFlightNotes = () => {
    if (flightMode === "recommended" && !selectedFlight) return flightNotes.trim() || undefined;
    if (flightMode !== "arrange") return undefined;

    const from = flightFrom
      ? `${flightFrom.iata}${flightFrom.name && flightFrom.name !== flightFrom.iata ? ` (${flightFrom.name})` : ""}`
      : flightFromDraft.trim();
    const to = flightTo
      ? `${flightTo.iata}${flightTo.name && flightTo.name !== flightTo.iata ? ` (${flightTo.name})` : ""}`
      : flightToDraft.trim();

    const paxBits = [
      `${flightPax.adults} adult${flightPax.adults === 1 ? "" : "s"}${
        flightPax.adult_residents ? ` (${flightPax.adult_residents} resident)` : ""
      }`,
      flightPax.youths
        ? `${flightPax.youths} youth${flightPax.youth_residents ? ` (${flightPax.youth_residents} resident)` : ""}`
        : "",
      flightPax.children
        ? `${flightPax.children} child${flightPax.children === 1 ? "" : "ren"}${
            flightPax.child_residents ? ` (${flightPax.child_residents} resident)` : ""
          }`
        : "",
      flightPax.infants
        ? `${flightPax.infants} infant${flightPax.infants === 1 ? "" : "s"}${
            flightPax.infant_residents ? ` (${flightPax.infant_residents} resident)` : ""
          }`
        : "",
    ].filter(Boolean);

    const prefs = [
      flightOneWay ? "one way" : "return",
      flightDirectOnly ? "direct flights only" : "",
      flightLowCost ? "low-cost OK" : "full-service preferred",
    ].filter(Boolean);

    const lines = [
      "FLIGHT REQUEST — please arrange manually",
      `Route: ${from || "—"} → ${to || "—"}`,
      `Depart: ${flightDepart || "—"}`,
      flightOneWay ? "" : `Return: ${flightReturn || "—"}`,
      `Travellers: ${paxBits.join(", ")}`,
      `Preferences: ${prefs.join(", ")}`,
      flightNotes.trim() ? `Notes: ${flightNotes.trim()}` : "",
    ].filter(Boolean);

    return lines.join("\n");
  };

  const submit = async () => {
    if (!quote) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const effectiveBuyerName = (
        buyer.name.trim() ||
        `${travellers[0]?.first_name || ""} ${travellers[0]?.last_name || ""}`.trim()
      ).trim();
      const effectiveBuyerEmail = (
        buyer.email.trim() ||
        travellers[0]?.email?.trim() ||
        currentUser?.email ||
        ""
      ).trim();

      if (effectiveBuyerName.length < 2) {
        throw new Error(
          "Please provide the full name (at least 2 characters) of the lead traveller on the Travellers step.",
        );
      }
      if (!effectiveBuyerEmail || !effectiveBuyerEmail.includes("@")) {
        throw new Error(
          "Please provide a valid email address for the lead traveller on the Travellers step.",
        );
      }

      const nameParts = effectiveBuyerName.split(" ");
      const fallbackFirst = nameParts[0] || "Traveler";
      const fallbackLast = nameParts.slice(1).join(" ") || "Lead";

      const booking = await createMotBooking({
        quote_id: quote.quote_id,
        buyer_name: effectiveBuyerName,
        buyer_email: effectiveBuyerEmail,
        buyer_phone: buyer.phone?.trim() || travellers[0]?.phone?.trim() || undefined,
        passengers: travellers.map((t, idx) => ({
          first_name: t.first_name.trim() || (idx === 0 ? fallbackFirst : `Guest ${idx + 1}`),
          last_name: t.last_name.trim() || (idx === 0 ? fallbackLast : "Traveler"),
          email: t.email?.trim() || (idx === 0 ? effectiveBuyerEmail : undefined),
          phone: t.phone?.trim() || (idx === 0 ? buyer.phone?.trim() || undefined : undefined),
          passport_number: t.passport_number?.trim() || undefined,
        })),
        flight_notes: composeFlightNotes(),
        flight_mode: flightMode,
        payment_method: paymentMethod,
        agree_auto_charge:
          paymentMethod === "card" && paymentPlan === "deposit" ? agreeAutoCharge : false,
        authToken: getToken() ?? undefined,
      });

      if (paymentMethod === "card" && booking.client_secret) {
        if (!stripe || !elements) throw new Error("Payment form not ready.");
        const card = elements.getElement(CardElement);
        if (!card) throw new Error("Card details missing.");
        const { error, paymentIntent } = await stripe.confirmCardPayment(booking.client_secret, {
          payment_method: {
            card,
            billing_details: { name: effectiveBuyerName, email: effectiveBuyerEmail },
          },
        });
        if (error) throw new Error(error.message ?? "Card payment failed.");
        if (paymentIntent?.status === "succeeded") {
          const confirmed = await confirmMotPayment(booking.id, paymentIntent.id);
          // confirm returns updated payment fields only — keep the booking's
          // currency / grand_total / due_now.
          setResult({ ...booking, ...confirmed });
        } else {
          setResult(booking);
        }
      } else {
        setResult(booking);
      }
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const paidNow = (result.grand_total || 0) - (result.pending_balance || 0);
    return (
      <PageFrame showBackButton={false} backButtonFallback="/make-your-own-trip">
        <div className="max-w-2xl mx-auto px-6 py-16 md:py-20 font-mono text-center">
          <h1 className="text-4xl md:text-5xl font-bold uppercase mb-4">Thank you</h1>
          <p className="text-base text-[var(--ink)]/70 mb-8">
            Your Make Your Own Trip request <strong>{result.reference}</strong> has been received.
          </p>
          <div className="border-2 border-[var(--ink)] shadow-[5px_5px_0_0_var(--ink)] p-6 text-left text-base space-y-2">
            <Row k="Grand total" v={money(result.grand_total, result.currency)} />
            <Row k="Paid now" v={money(paidNow, result.currency)} />
            <Row k="Balance to pay" v={money(result.pending_balance, result.currency)} />
          </div>
          {result.schedule.length > 0 && (
            <div className="mt-6 text-left text-base border-2 border-[var(--ink)] shadow-[5px_5px_0_0_var(--ink)] p-6">
              <div className="font-bold uppercase mb-3 tracking-[0.14em]">Payment schedule</div>
              {result.schedule.map((s) => (
                <div
                  key={s.id}
                  className="flex justify-between border-t border-[var(--ink)]/20 py-2"
                >
                  <span>
                    {s.name} · {s.due_date ?? "—"} · {s.status}
                  </span>
                  <span className="font-bold">{money(s.amount, s.currency)}</span>
                </div>
              ))}
            </div>
          )}
          <button
            type="button"
            className="mt-10 border-2 border-[var(--ink)] px-8 py-4 text-base uppercase font-bold tracking-[0.16em] shadow-[4px_4px_0_0_var(--ink)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_var(--ink)] transition-all"
            onClick={() => navigate({ to: "/make-your-own-trip" })}
          >
            Back to trips
          </button>
        </div>
      </PageFrame>
    );
  }

  return (
    <PageFrame showBackButton={false} backButtonFallback={`/make-your-own-trip/${trip.slug}`}>
      <div className="w-full max-w-screen-2xl mx-auto px-5 md:px-10 lg:px-14 py-10 md:py-14 flex flex-col lg:flex-row gap-10 lg:gap-14 font-mono">
        {/* main column — min-w-0 so the calendar can shrink instead of pushing
            the summary panel below it */}
        <div className="min-w-0 lg:flex-1">
          <h1 className="text-3xl md:text-4xl font-bold uppercase mb-8">Build your trip</h1>

          {/* stepper */}
          <ol className="flex flex-wrap gap-2.5 mb-10 text-sm md:text-base uppercase font-bold">
            {STEPS.map((s, i) => (
              <li
                key={s}
                className={`px-4 py-2.5 border-2 ${
                  i === step
                    ? "bg-[var(--coral)] text-white border-[var(--ink)] shadow-[3px_3px_0_0_var(--ink)]"
                    : i < step
                      ? "bg-[var(--paleblue)] border-[var(--ink)]"
                      : "border-[var(--ink)]/30 text-[var(--ink)]/40"
                }`}
              >
                {i + 1}. {s}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <div className="space-y-6">
              {packages.length > 0 && (
                <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)]">
                  <label className="block text-base font-bold uppercase mb-3">
                    Choose a package
                  </label>
                  <div className="space-y-3">
                    {packages.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPackageId(p.id)}
                        className={`w-full text-left border-2 p-4 ${
                          packageId === p.id
                            ? "border-[var(--coral)] bg-[var(--paleblue)] shadow-[2px_2px_0_0_var(--ink)]"
                            : "border-[var(--ink)]/40"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-base font-bold uppercase">{p.name}</span>
                          <span className="text-base font-bold text-[var(--coral)]">
                            {money(p.price, p.currency ?? trip.currency)} pp
                          </span>
                        </div>
                        {p.description && (
                          <div className="text-sm text-[var(--ink)]/60 mt-1">{p.description}</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Payment option — Full payment or Deposit per person */}
              <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)]">
                <label className="block text-base font-bold uppercase mb-3">Payment option</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentPlan("deposit")}
                    className={`text-left border-2 p-4 ${
                      paymentPlan === "deposit"
                        ? "border-[var(--coral)] bg-[var(--paleblue)] shadow-[2px_2px_0_0_var(--ink)]"
                        : "border-[var(--ink)]/40"
                    }`}
                  >
                    <div className="text-base font-bold uppercase">Deposit per person</div>
                    <div className="text-sm text-[var(--ink)]/60 mt-1">
                      {depositPerPerson > 0
                        ? `${money(depositPerPerson, trip.currency)} pp now`
                        : "Pay a deposit now"}
                      , balance on the schedule.
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentPlan("full")}
                    className={`text-left border-2 p-4 ${
                      paymentPlan === "full"
                        ? "border-[var(--coral)] bg-[var(--paleblue)] shadow-[2px_2px_0_0_var(--ink)]"
                        : "border-[var(--ink)]/40"
                    }`}
                  >
                    <div className="text-base font-bold uppercase">Full payment</div>
                    <div className="text-sm text-[var(--ink)]/60 mt-1">
                      Pay 100% of the trip now — nothing left to pay later.
                    </div>
                  </button>
                </div>
              </div>

              <MotCalendarPicker
                availableDates={availableDates}
                selectedDate={startDate}
                onSelectDate={setStartDate}
                startingPrice={Math.round(selectedPackage?.price ?? trip.starting_price)}
              />
              {flexNights > 0 && (
                <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)]">
                  <label className="block text-base font-bold uppercase mb-2">
                    Extend or reduce the trip
                  </label>
                  <p className="text-sm text-[var(--ink)]/60 mb-3">
                    Up to {flexNights} night{flexNights > 1 ? "s" : ""} either way
                    {perNightRate > 0
                      ? ` · ${money(perNightRate, trip.currency)} per night per person`
                      : ""}
                    .
                  </p>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setDurationAdjust((v) => Math.max(-flexNights, v - 1))}
                      disabled={durationAdjust <= -flexNights}
                      className="w-11 h-11 border-2 border-[var(--ink)] text-xl font-bold disabled:opacity-30"
                    >
                      −
                    </button>
                    <span className="text-base font-bold uppercase min-w-[9rem] text-center">
                      {durationAdjust === 0
                        ? "Standard length"
                        : `${durationAdjust > 0 ? "+" : ""}${durationAdjust} night${
                            Math.abs(durationAdjust) > 1 ? "s" : ""
                          }`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDurationAdjust((v) => Math.min(flexNights, v + 1))}
                      disabled={durationAdjust >= flexNights}
                      className="w-11 h-11 border-2 border-[var(--ink)] text-xl font-bold disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
              <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)] space-y-5">
                <div>
                  <label className="block text-base font-bold uppercase mb-2">
                    Travellers ({trip.min_pax}–{trip.max_pax})
                  </label>
                  <input
                    type="number"
                    min={trip.min_pax}
                    max={trip.max_pax}
                    value={numPax}
                    onChange={(e) =>
                      setNumPax(
                        Math.max(
                          trip.min_pax,
                          Math.min(trip.max_pax, Number(e.target.value) || trip.min_pax),
                        ),
                      )
                    }
                    className={FIELD + " w-28"}
                  />
                </div>
                <div>
                  <label className="block text-base font-bold uppercase mb-2">Room types</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(["single", "double", "twin"] as const).map((rt) => (
                      <label key={rt} className="text-xs uppercase font-bold text-[var(--ink)]/70">
                        {rt}
                        <input
                          type="number"
                          min={0}
                          value={rooms[rt]}
                          onChange={(e) =>
                            setRooms((p) => ({
                              ...p,
                              [rt]: Math.max(0, Number(e.target.value) || 0),
                            }))
                          }
                          className={FIELD + " w-full mt-1"}
                        />
                      </label>
                    ))}
                  </div>
                </div>
                <label className="flex items-center gap-3 text-base font-bold uppercase">
                  <input
                    type="checkbox"
                    className="w-5 h-5"
                    checked={wantsPreNight}
                    onChange={(e) => setWantsPreNight(e.target.checked)}
                  />
                  Extra night before the trip
                  {trip.pre_night_price_per_person
                    ? ` (+${money(trip.pre_night_price_per_person, trip.currency)} pp)`
                    : ""}
                </label>
                {wantsPreNight && (
                  <input
                    type="date"
                    value={preNightDate}
                    onChange={(e) => setPreNightDate(e.target.value)}
                    className={FIELD + " w-full sm:w-64"}
                  />
                )}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)] space-y-3">
                <h3 className="text-base font-bold uppercase tracking-[0.12em]">
                  Lead traveller / buyer
                </h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  <input
                    placeholder="Full name *"
                    value={buyer.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setBuyer((b) => ({ ...b, name: val }));
                      if (val.trim()) {
                        const parts = val.trim().split(" ");
                        const first = parts[0] || "";
                        const last = parts.slice(1).join(" ") || "";
                        setTravellers((prev) => {
                          const next = [...prev];
                          if (next.length > 0) {
                            next[0] = {
                              ...next[0],
                              first_name: next[0].first_name || first,
                              last_name: next[0].last_name || last,
                            };
                          }
                          return next;
                        });
                      }
                    }}
                    className={FIELD}
                  />
                  <input
                    placeholder="Email *"
                    value={buyer.email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setBuyer((b) => ({ ...b, email: val }));
                      setTravellers((prev) => {
                        const next = [...prev];
                        if (next.length > 0 && !next[0].email) {
                          next[0] = { ...next[0], email: val };
                        }
                        return next;
                      });
                    }}
                    className={FIELD}
                  />
                  <input
                    placeholder="Phone"
                    value={buyer.phone}
                    onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
                    className={FIELD}
                  />
                </div>
              </div>
              {travellers.map((t, i) => (
                <div
                  key={i}
                  className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)] grid sm:grid-cols-2 gap-3"
                >
                  <div className="sm:col-span-2 text-base font-bold uppercase tracking-[0.12em]">
                    Traveller {i + 1}
                  </div>
                  <input
                    placeholder="First name"
                    value={t.first_name}
                    onChange={(e) => updTrav(i, { first_name: e.target.value })}
                    className={FIELD}
                  />
                  <input
                    placeholder="Last name"
                    value={t.last_name}
                    onChange={(e) => updTrav(i, { last_name: e.target.value })}
                    className={FIELD}
                  />
                  <input
                    placeholder="Email (optional)"
                    value={t.email ?? ""}
                    onChange={(e) => updTrav(i, { email: e.target.value })}
                    className={FIELD}
                  />
                  <input
                    placeholder="Passport / DNI (optional)"
                    value={t.passport_number ?? ""}
                    onChange={(e) => updTrav(i, { passport_number: e.target.value })}
                    className={FIELD}
                  />
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {trip.city_nights.map((c) => (
                <div
                  key={c.city}
                  className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)]"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-bold uppercase">
                      {c.city} · {c.nights} night{c.nights > 1 ? "s" : ""}
                    </h3>
                    <button
                      type="button"
                      onClick={() => loadHotels(c.city)}
                      className="text-base underline font-bold"
                      disabled={hotelLoading === c.city}
                    >
                      {hotelLoading === c.city
                        ? "Searching…"
                        : hotelResults[c.city]
                          ? "Refresh"
                          : "Find hotels"}
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {(hotelResults[c.city] ?? []).map((h) => {
                      const sel = selectedHotels[c.city]?.hotel_id === h.hotel_id;
                      return (
                        <button
                          type="button"
                          key={h.hotel_id}
                          onClick={() => setSelectedHotels((p) => ({ ...p, [c.city]: h }))}
                          className={`text-left border-2 p-4 text-base ${sel ? "border-[var(--coral)] bg-[var(--paleblue)] shadow-[2px_2px_0_0_var(--ink)]" : "border-[var(--ink)]/40"}`}
                        >
                          <div className="font-bold">{h.name}</div>
                          <div className="text-[var(--ink)]/60 mt-1">
                            {h.stars ? `${h.stars}★ · ` : ""}
                            {money(h.price_per_night, h.currency ?? trip.currency)}/night
                          </div>
                          <div className="text-[var(--ink)]/60">
                            {money(h.price_per_night * c.nights, h.currency ?? trip.currency)} total
                          </div>
                        </button>
                      );
                    })}
                    {!hotelResults[c.city] && (
                      <p className="text-base text-[var(--ink)]/50 col-span-full">
                        Click "Find hotels" to load options.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              {trip.addons.length === 0 && (
                <p className="text-base text-[var(--ink)]/60">No add-ons for this trip.</p>
              )}
              {trip.addons.map((a) => (
                <div
                  key={a.id}
                  className="border-2 border-[var(--ink)] p-4 shadow-[4px_4px_0_0_var(--ink)] flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-base font-bold uppercase">{a.title}</div>
                    <div className="text-base text-[var(--ink)]/60 mt-1">
                      {money(a.price, a.currency)}{" "}
                      <span className="text-[var(--ink)]/45">
                        /{a.pricing_type.replace("PER_", "").toLowerCase()}
                      </span>
                    </div>
                    {a.description && (
                      <div className="text-base text-[var(--ink)]/55 mt-1">{a.description}</div>
                    )}
                  </div>
                  <label className="shrink-0 text-xs uppercase font-bold text-[var(--ink)]/60 text-right">
                    Qty
                    <select
                      value={addonQty[a.id] ?? 0}
                      onChange={(e) =>
                        setAddonQty((p) => ({ ...p, [a.id]: Number(e.target.value) }))
                      }
                      className={FIELD + " block mt-1 w-20"}
                    >
                      {Array.from({ length: (a.max_quantity ?? 10) + 1 }, (_, n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-3">
                {(
                  [
                    ["own", "I'll arrange my own flights", "Skip this step and continue."],
                    [
                      "recommended",
                      "Select from recommended flights",
                      `Live fares for your dates. A ${money(
                        trip.flight_service_fee ?? 80,
                        trip.currency,
                      )} processing fee + ${trip.flight_card_fee_percent ?? 2.5}% card commission applies to flights booked through us.`,
                    ],
                    [
                      "arrange",
                      "Please arrange flights for me",
                      "Tell us your requirements and our team will send options.",
                    ],
                  ] as const
                ).map(([mode, title, desc]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setFlightMode(mode);
                      if (mode !== "recommended") {
                        setSelectedFlight(null);
                        setFlightSearch(null);
                      }
                    }}
                    className={`w-full text-left border-2 p-4 ${
                      flightMode === mode
                        ? "border-[var(--coral)] bg-[var(--paleblue)] shadow-[2px_2px_0_0_var(--ink)]"
                        : "border-[var(--ink)]/40"
                    }`}
                  >
                    <div className="text-base font-bold uppercase">{title}</div>
                    <div className="text-sm text-[var(--ink)]/60 mt-1">{desc}</div>
                  </button>
                ))}
              </div>

              {flightNeeded && (
                <div className="border-2 border-[var(--ink)] shadow-[4px_4px_0_0_var(--ink)]">
                  <div className="p-5 space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <AirportPicker
                        label="From"
                        value={flightFrom}
                        onChange={setFlightFrom}
                        onDraft={setFlightFromDraft}
                        placeholder="City or 3-letter code"
                      />
                      <AirportPicker
                        label={`To — ${trip.destination ?? trip.country ?? "destination"}`}
                        value={flightTo}
                        onChange={setFlightTo}
                        onDraft={setFlightToDraft}
                        placeholder="Destination airport"
                      />
                      <div>
                        <label className="block text-xs font-bold uppercase mb-1 text-[var(--ink)]/70">
                          Departure date
                        </label>
                        <input
                          type="date"
                          value={flightDepart}
                          onChange={(e) => setFlightDepart(e.target.value)}
                          className={FIELD + " w-full"}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase mb-1 text-[var(--ink)]/70">
                          Return date
                        </label>
                        <input
                          type="date"
                          value={flightReturn}
                          disabled={flightOneWay}
                          onChange={(e) => setFlightReturn(e.target.value)}
                          className={FIELD + " w-full disabled:opacity-40"}
                        />
                      </div>
                    </div>

                    {/* passengers */}
                    <div>
                      <div className="text-xs font-bold uppercase mb-2 tracking-[0.12em] text-[var(--ink)]/70">
                        Number of members
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2">
                        <PaxRow
                          label="Adults"
                          count={flightPax.adults}
                          residents={flightPax.adult_residents ?? 0}
                          onCount={(v) => setPax("adults", v)}
                          onRes={(v) => setPax("adult_residents", v)}
                          min={1}
                        />
                        <PaxRow
                          label="Youth"
                          count={flightPax.youths ?? 0}
                          residents={flightPax.youth_residents ?? 0}
                          onCount={(v) => setPax("youths", v)}
                          onRes={(v) => setPax("youth_residents", v)}
                        />
                        <PaxRow
                          label="Children"
                          count={flightPax.children ?? 0}
                          residents={flightPax.child_residents ?? 0}
                          onCount={(v) => setPax("children", v)}
                          onRes={(v) => setPax("child_residents", v)}
                        />
                        <PaxRow
                          label="Infants"
                          count={flightPax.infants ?? 0}
                          residents={flightPax.infant_residents ?? 0}
                          onCount={(v) => setPax("infants", v)}
                          onRes={(v) => setPax("infant_residents", v)}
                        />
                      </div>
                      <p className="text-[11px] text-[var(--ink)]/45 mt-1">
                        Resident discounts are verified at booking and apply only on resident routes
                        (Canaries, Balearics, Ceuta &amp; Melilla).
                      </p>
                    </div>

                    {/* characteristics + rates */}
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold uppercase">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4"
                          checked={flightOneWay}
                          onChange={(e) => setFlightOneWay(e.target.checked)}
                        />
                        One way
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4"
                          checked={flightDirectOnly}
                          onChange={(e) => setFlightDirectOnly(e.target.checked)}
                        />
                        Only direct flights
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4"
                          checked={flightLowCost}
                          onChange={(e) => setFlightLowCost(e.target.checked)}
                        />
                        Low cost
                      </label>
                    </div>

                    {flightMode === "recommended" && (
                      <button
                        type="button"
                        onClick={runFlightSearch}
                        disabled={flightLoading}
                        className="bg-[var(--coral)] text-white border-2 border-[var(--ink)] px-6 py-3 text-base uppercase font-bold shadow-[3px_3px_0_0_var(--ink)] disabled:opacity-50"
                      >
                        {flightLoading ? "Searching…" : "Search flights"}
                      </button>
                    )}

                    {flightError && (
                      <div className="text-sm text-[var(--coral)] font-bold">{flightError}</div>
                    )}

                    {flightMode === "recommended" && selectedFlight && (
                      <div className="border-2 border-[var(--ink)]/30 p-3 text-sm">
                        Selected flight{" "}
                        {money(
                          Number(selectedFlight.total_price ?? selectedFlight.price ?? 0),
                          selectedFlight.currency ?? trip.currency,
                        )}{" "}
                        + {money(trip.flight_service_fee ?? 80, trip.currency)} fee +{" "}
                        {trip.flight_card_fee_percent ?? 2.5}% card commission (shown in the
                        summary).
                      </div>
                    )}

                    {/* results */}
                    {flightMode === "recommended" && flightSearch && !flightLoading && (
                      <div className="space-y-4 pt-1">
                        {flightSearch.flights.length > 0 && (
                          <div className="space-y-2">
                            <div className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink)]/70">
                              {flightSearch.flights.length} flight
                              {flightSearch.flights.length > 1 ? "s" : ""} available
                            </div>
                            {flightSearch.flights.map((f) => (
                              <FlightCard
                                key={f.offer_id ?? f.flight_ref}
                                f={f}
                                ccy={trip.currency}
                                selected={selectedFlight?.offer_id === f.offer_id}
                                onSelect={() =>
                                  setSelectedFlight(
                                    selectedFlight?.offer_id === f.offer_id ? null : f,
                                  )
                                }
                              />
                            ))}
                          </div>
                        )}

                        {flightSearch.flights.length === 0 &&
                          flightSearch.alternatives.length > 0 && (
                            <div className="space-y-2">
                              <div className="text-sm text-[var(--coral)] font-bold">
                                No flights match your exact criteria. Alternative options:
                              </div>
                              {flightSearch.alternatives.map((f) => (
                                <FlightCard
                                  key={f.offer_id ?? f.flight_ref}
                                  f={f}
                                  ccy={trip.currency}
                                  selected={selectedFlight?.offer_id === f.offer_id}
                                  onSelect={() =>
                                    setSelectedFlight(
                                      selectedFlight?.offer_id === f.offer_id ? null : f,
                                    )
                                  }
                                />
                              ))}
                            </div>
                          )}

                        {flightSearch.flights.length === 0 &&
                          flightSearch.alternatives.length === 0 && (
                            <div className="border-2 border-[var(--ink)]/30 p-4 text-base text-[var(--ink)]/70">
                              {flightSearch.message ??
                                "No flights available for the selected criteria."}{" "}
                              Try different dates, nearby airports, or turn off “Only direct
                              flights”.
                            </div>
                          )}
                      </div>
                    )}

                    <textarea
                      rows={2}
                      placeholder={
                        flightMode === "arrange"
                          ? "Tell us your ideal times, airports, airline preferences, baggage needs…"
                          : "Prefer to have us book it? Tell us your ideal times / airports and we'll send options."
                      }
                      value={flightNotes}
                      onChange={(e) => setFlightNotes(e.target.value)}
                      className={FIELD + " w-full h-auto py-2"}
                    />
                    {flightMode === "arrange" && (
                      <p className="text-xs text-[var(--ink)]/50">
                        Your flight isn't priced now — our team will confirm options and cost
                        separately after your reservation.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)]">
                <div className="text-base font-bold uppercase mb-2 tracking-[0.12em]">
                  Discount code
                </div>
                <input
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className={FIELD + " w-full sm:w-64"}
                />
              </div>
              {quote?.warnings.map((w, i) => (
                <div key={i} className="text-sm text-[var(--coral)] font-bold">
                  ⚠ {w}
                </div>
              ))}

              {flightMode === "arrange" && (
                <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)]">
                  <div className="text-base font-bold uppercase mb-2 tracking-[0.12em]">
                    Flight request — arranged by our team
                  </div>
                  <pre className="text-sm text-[var(--ink)]/70 whitespace-pre-wrap font-mono">
                    {composeFlightNotes() ?? "—"}
                  </pre>
                  <p className="text-xs text-[var(--ink)]/50 mt-2">
                    This is sent to our team with your reservation. Flights are quoted and confirmed
                    separately — not included in the price below.
                  </p>
                </div>
              )}

              <p className="text-base text-[var(--ink)]/60">
                Review the price breakdown and payment schedule in the panel, then continue to
                payment.
              </p>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <div className="flex gap-3">
                {(["card", "bank"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPaymentMethod(m)}
                    className={`border-2 border-[var(--ink)] px-5 py-2.5 text-base uppercase font-bold ${paymentMethod === m ? "bg-[var(--coral)] text-white shadow-[2px_2px_0_0_var(--ink)]" : ""}`}
                  >
                    {m === "card" ? "Card" : "Bank transfer"}
                  </button>
                ))}
              </div>
              {paymentMethod === "card" ? (
                <div className="border-2 border-[var(--ink)] p-5 shadow-[4px_4px_0_0_var(--ink)]">
                  <CardElement
                    options={{ style: { base: { fontSize: "16px", color: "#1f1f23" } } }}
                  />
                </div>
              ) : (
                <p className="text-base text-[var(--ink)]/70">
                  {paymentPlan === "full"
                    ? "We'll email bank-transfer instructions for the full amount once your request is registered."
                    : "We'll email bank-transfer instructions for the deposit now, and a reminder before each installment."}
                </p>
              )}

              {/* Auto-charge consent — only for card + deposit plan with a balance left */}
              {paymentMethod === "card" &&
                paymentPlan === "deposit" &&
                (quote?.breakdown.pending_balance ?? 0) > 0 && (
                  <label className="flex items-start gap-3 text-sm border-2 border-[var(--ink)] p-4 bg-[var(--paleblue)]">
                    <input
                      type="checkbox"
                      className="w-5 h-5 mt-0.5 shrink-0"
                      checked={agreeAutoCharge}
                      onChange={(e) => setAgreeAutoCharge(e.target.checked)}
                    />
                    <span>
                      I authorise Artchitectours to automatically charge this card for the remaining
                      payments shown in the schedule, on their due dates. I can cancel or change
                      this by contacting Artchitectours before a payment is due.
                    </span>
                  </label>
                )}

              {submitError && (
                <div className="text-sm text-[var(--coral)] font-bold">{submitError}</div>
              )}
              <button
                type="button"
                disabled={
                  submitting ||
                  !quote ||
                  (paymentMethod === "card" &&
                    paymentPlan === "deposit" &&
                    (quote?.breakdown.pending_balance ?? 0) > 0 &&
                    !agreeAutoCharge)
                }
                onClick={submit}
                className="bg-[var(--coral)] text-white border-2 border-[var(--ink)] shadow-[4px_4px_0_0_var(--ink)] px-8 py-4 text-base uppercase font-bold tracking-[0.16em] disabled:opacity-50 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_var(--ink)] transition-all"
              >
                {submitting
                  ? "Processing…"
                  : quote
                    ? `Pay ${money(quote.breakdown.due_now, quote.breakdown.currency)} & reserve`
                    : "…"}
              </button>
            </div>
          )}

          {/* nav */}
          <div className="flex justify-between mt-10">
            <button
              type="button"
              onClick={() => {
                if (step > 0) {
                  setStep((s) => Math.max(0, s - 1));
                } else {
                  if (typeof window !== "undefined" && window.history.state?.idx > 0) {
                    router.history.back();
                  } else {
                    navigate({ to: `/make-your-own-trip/${trip.slug}` });
                  }
                }
              }}
              className="border-2 border-[var(--ink)] px-6 py-3 uppercase text-base font-bold shadow-[3px_3px_0_0_var(--ink)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_var(--ink)] transition-all cursor-pointer"
            >
              Back
            </button>
            {step < STEPS.length - 1 && (
              <button
                type="button"
                disabled={!canNext()}
                onClick={() => setStep((s) => s + 1)}
                className="border-2 border-[var(--ink)] px-6 py-3 uppercase text-base font-bold shadow-[3px_3px_0_0_var(--ink)] disabled:opacity-30 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_var(--ink)] transition-all"
              >
                Next
              </button>
            )}
          </div>
        </div>

        {/* summary panel */}
        <aside className="w-full lg:w-[420px] lg:shrink-0 border-2 border-[var(--ink)] shadow-[5px_5px_0_0_var(--ink)] p-6 h-max lg:sticky lg:top-6 lg:self-start text-base bg-[var(--paper)]">
          <div className="text-lg font-bold uppercase mb-1 leading-tight">{trip.title}</div>
          {startDate ? (
            <div className="text-[var(--ink)]/60 mb-4">
              Start {startDate} · {numPax} pax
            </div>
          ) : (
            <div className="text-[var(--ink)]/50 mb-4">Pick a start date to see pricing</div>
          )}
          {quoteError && <div className="text-[var(--coral)] font-bold mb-3">{quoteError}</div>}
          {quote && (
            <>
              {(
                [
                  [
                    selectedPackage ? `Land — ${selectedPackage.name}` : "Land",
                    quote.breakdown.land,
                  ],
                  ["Duration change", quote.breakdown.duration_adjust],
                  ["Hotels", quote.breakdown.hotels],
                  ["Flights", quote.breakdown.flights],
                  ["Flight fees", quote.breakdown.flight_fees],
                  ["Add-ons", quote.breakdown.addons],
                  ["Extra night", quote.breakdown.pre_night],
                  ["Discount", -quote.breakdown.discount],
                ] as const
              )
                .filter(([k, v]) =>
                  k === "Duration change" || k === "Flight fees" ? Number(v || 0) !== 0 : true,
                )
                .map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1">
                    <span className="text-[var(--ink)]/60">{k}</span>
                    <span>{money(v, quote.breakdown.currency)}</span>
                  </div>
                ))}
              <div className="flex justify-between font-bold border-t-2 border-[var(--ink)] mt-2 pt-2 text-base">
                <span>Grand total</span>
                <span>{money(quote.breakdown.grand_total, quote.breakdown.currency)}</span>
              </div>
              <div className="flex justify-between text-[var(--coral)] font-bold mt-1">
                <span>Due now</span>
                <span>{money(quote.breakdown.due_now, quote.breakdown.currency)}</span>
              </div>
              <div className="flex justify-between text-[var(--ink)]/60">
                <span>Pending</span>
                <span>{money(quote.breakdown.pending_balance, quote.breakdown.currency)}</span>
              </div>
              <div className="mt-4 border-t border-[var(--ink)]/20 pt-3">
                <div className="font-bold uppercase mb-2 tracking-[0.12em] text-xs">
                  Payment schedule
                </div>
                {quote.schedule.map((s, i) => (
                  <div key={i} className="flex justify-between py-1">
                    <span className="text-[var(--ink)]/60">
                      {s.name}
                      {s.due_date ? ` · ${s.due_date}` : ""}
                    </span>
                    <span>{money(s.amount, s.currency)}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </aside>
      </div>
    </PageFrame>
  );

  function updTrav(i: number, patch: Partial<Traveller>) {
    setTravellers((prev) => {
      const next = prev.map((t, j) => (j === i ? { ...t, ...patch } : t));
      if (i === 0) {
        const t0 = next[0];
        setBuyer((b) => {
          const fullName = `${t0.first_name || ""} ${t0.last_name || ""}`.trim();
          return {
            ...b,
            name: fullName || b.name,
            email: t0.email || b.email,
            phone: t0.phone || b.phone,
          };
        });
      }
      return next;
    });
  }
}

const FIELD =
  "h-12 px-3.5 border-2 border-[var(--ink)] bg-white text-base font-mono outline-none focus:shadow-[2px_2px_0_0_var(--ink)]";

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-[var(--ink)]/60">{k}</span>
      <span className="font-bold">{v}</span>
    </div>
  );
}

function PaxRow({
  label,
  count,
  residents,
  onCount,
  onRes,
  min = 0,
}: {
  label: string;
  count: number;
  residents: number;
  onCount: (v: number) => void;
  onRes: (v: number) => void;
  min?: number;
}) {
  return (
    <div className="flex items-center gap-3 border-2 border-[var(--ink)]/30 px-3 py-2">
      <span className="w-20 text-xs font-bold uppercase">{label}</span>
      <label className="flex items-center gap-1 text-xs">
        <input
          type="number"
          min={min}
          value={count}
          onChange={(e) => onCount(Number(e.target.value) || 0)}
          className="w-14 h-9 px-2 border-2 border-[var(--ink)] bg-white text-base"
        />
      </label>
      <span className="text-[11px] uppercase text-[var(--ink)]/50">Residents</span>
      <input
        type="number"
        min={0}
        max={count}
        value={residents}
        onChange={(e) => onRes(Number(e.target.value) || 0)}
        className="w-14 h-9 px-2 border-2 border-[var(--ink)] bg-white text-base"
      />
    </div>
  );
}

function AirportPicker({
  label,
  value,
  onChange,
  onDraft,
  placeholder,
}: {
  label: string;
  value: MotAirport | null;
  onChange: (a: MotAirport | null) => void;
  onDraft?: (s: string) => void;
  placeholder?: string;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [opts, setOpts] = useState<MotAirport[]>([]);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const optsRef = useRef<MotAirport[]>([]);
  optsRef.current = opts;

  const setText = (s: string) => {
    setQ(s);
    onDraft?.(s);
  };
  const pickAirport = (a: MotAirport | null) => {
    onChange(a);
    setQ("");
    onDraft?.("");
  };

  // If the user typed a city/code and tabbed away without picking a row,
  // resolve it so "type + Search" works even when the lookup returns nothing.
  const resolveTyped = async () => {
    const text = q.trim();
    if (!text || value) return;
    const upper = text.toUpperCase();
    let list = optsRef.current;
    if (!list.length) {
      try {
        list = await searchMotAirports(text);
      } catch {
        list = [];
      }
    }
    const pick =
      list.find((a) => a.iata === upper) ?? list.find((a) => !a.is_train_or_bus) ?? list[0];
    if (pick) {
      pickAirport(pick);
    } else if (/^[a-z]{3}$/i.test(text)) {
      pickAirport({ iata: upper, name: upper });
    }
  };

  useEffect(() => {
    if (!open) return;
    if (timer.current) clearTimeout(timer.current);
    if (q.trim().length < 2) {
      setOpts([]);
      return;
    }
    timer.current = setTimeout(async () => {
      setLoading(true);
      try {
        setOpts(await searchMotAirports(q));
      } catch {
        setOpts([]);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [q, open]);

  return (
    <div className="relative">
      <label className="block text-xs font-bold uppercase mb-1 text-[var(--ink)]/70">{label}</label>
      {value && !open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setText("");
          }}
          className={FIELD + " w-full flex items-center justify-between text-left"}
        >
          <span className="truncate">
            <span className="font-bold">{value.iata}</span>
            {value.name && value.name !== value.iata ? (
              <span className="text-[var(--ink)]/60"> · {value.name}</span>
            ) : null}
          </span>
          <span className="text-[var(--ink)]/40 text-xs">change</span>
        </button>
      ) : (
        <input
          autoFocus={open}
          value={q}
          placeholder={placeholder ?? "City or 3-letter code"}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void resolveTyped().then(() => setOpen(false));
            }
          }}
          onBlur={() =>
            setTimeout(() => {
              setOpen(false);
              void resolveTyped();
            }, 150)
          }
          className={FIELD + " w-full"}
        />
      )}
      {open && q.trim().length >= 2 && (
        <ul className="absolute z-20 left-0 right-0 mt-1 max-h-64 overflow-auto bg-white border-2 border-[var(--ink)] shadow-[4px_4px_0_0_var(--ink)]">
          {loading && <li className="px-3 py-2 text-sm text-[var(--ink)]/50">Searching…</li>}
          {!loading && opts.length === 0 && (
            <li className="px-3 py-2 text-sm text-[var(--ink)]/50">
              {/^[a-z]{3}$/i.test(q.trim())
                ? `Press Enter to use “${q.trim().toUpperCase()}”`
                : "No matches — try a 3-letter airport code (e.g. MAD)"}
            </li>
          )}
          {opts.map((a) => (
            <li key={a.iata}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  pickAirport(a);
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-[var(--paleblue)]"
              >
                <span className="font-bold">{a.iata}</span>{" "}
                <span className="text-[var(--ink)]/70">{a.name}</span>
                {a.country ? <span className="text-[var(--ink)]/40"> · {a.country}</span> : null}
                {a.is_train_or_bus ? (
                  <span className="text-[var(--ink)]/40"> · rail/bus</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function fmtDT(v?: string | null) {
  if (!v) return "";
  // backend returns "dd/MM/yyyy HH:mm"
  const m = /^(\d{2})\/(\d{2})\/(\d{4})[ T](\d{2}):(\d{2})/.exec(v);
  if (m) return `${m[1]}/${m[2]} ${m[4]}:${m[5]}`;
  const d = new Date(v);
  return isNaN(d.getTime())
    ? v
    : d.toLocaleString(undefined, {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
}

function FlightCard({
  f,
  ccy,
  selected,
  onSelect,
}: {
  f: MotFlightResult;
  ccy: string;
  selected: boolean;
  onSelect: () => void;
}) {
  const price = Number(f.total_price ?? f.price ?? 0);
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`block w-full text-left border-2 p-4 ${
        selected
          ? "border-[var(--coral)] bg-[var(--paleblue)] shadow-[2px_2px_0_0_var(--ink)]"
          : "border-[var(--ink)]/40"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-base font-bold uppercase">
            {f.airline}
            {f.flight_number && f.flight_number !== f.airline ? ` · ${f.flight_number}` : ""}
            {f.provider === "lowcost" && (
              <span className="ml-2 text-[10px] px-1.5 py-0.5 border border-[var(--ink)] align-middle">
                LOW COST
              </span>
            )}
          </div>
          <div className="text-sm text-[var(--ink)]/70 mt-0.5">
            {fmtDT(f.departure_time)} → {fmtDT(f.arrival_time)}
            {f.duration ? ` · ${f.duration}` : ""}
            {typeof f.stops === "number"
              ? ` · ${f.stops === 0 ? "direct" : `${f.stops} stop${f.stops > 1 ? "s" : ""}`}`
              : ""}
          </div>
          {f.return_departure_time && (
            <div className="text-sm text-[var(--ink)]/70">
              Return {fmtDT(f.return_departure_time)}
              {f.return_arrival_time ? ` → ${fmtDT(f.return_arrival_time)}` : ""}
            </div>
          )}
          <div className="text-xs text-[var(--ink)]/50 mt-1">
            {f.cabin_class ? `${f.cabin_class} · ` : ""}
            {f.baggage_included ?? ""}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-base font-bold text-[var(--coral)]">
            {money(price, f.currency ?? ccy)}
          </div>
          {f.price_per_passenger ? (
            <div className="text-[11px] text-[var(--ink)]/50">
              {money(Number(f.price_per_passenger), f.currency ?? ccy)}/pax
            </div>
          ) : null}
        </div>
      </div>
    </button>
  );
}

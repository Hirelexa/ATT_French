import { useState, useEffect } from "react";
import { createFileRoute, notFound, Link, useNavigate } from "@tanstack/react-router";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { PageFrame } from "@/components/site/PageFrame";
import { CTAButton } from "@/components/site/CTAButton";
import { fetchTrip, createBooking, confirmBookingPayment } from "@/lib/api";
import { isLoggedIn, getToken, getUser } from "@/lib/auth";

// Loaded once at module scope per Stripe.js guidance — recreating it per render
// tears down and reinitializes the whole Elements instance.
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string);

type BookSearch = { date?: string; tourId?: string };

export const Route = createFileRoute("/book/$slug")({
  validateSearch: (search: Record<string, unknown>): BookSearch => ({
    date: typeof search.date === "string" ? search.date : undefined,
    tourId: typeof search.tourId === "string" ? search.tourId : undefined,
  }),
  loader: async ({ params }) => {
    const trip = await fetchTrip(params.slug);
    if (!trip) throw notFound();
    return trip;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Trip not found — Artchitectours" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `Book ${loaderData.destination} — Artchitectours` },
        { name: "description", content: `Reserve your spot on the ${loaderData.destination} architectural trip.` },
      ],
    };
  },
  component: BookingPage,
  notFoundComponent: () => (
    <PageFrame><div className="p-10 uppercase tracking-[0.22em]">Trip not found</div></PageFrame>
  ),
});

const FIELD_CLS =
  "border border-[var(--ink)] bg-[var(--paper)] px-3 py-3 text-sm uppercase tracking-[0.05em] focus:outline-none focus:bg-[oklch(0.96_0.004_90)]";
const KICKER = "text-[11px] tracking-[0.22em] uppercase";

type Method = "card" | "bank";

const CARD_ELEMENT_OPTIONS = {
  hidePostalCode: true,
  style: {
    base: {
      fontSize: "14px",
      fontFamily: "inherit",
      color: "var(--ink)",
      "::placeholder": { color: "var(--muted-foreground)" },
    },
    invalid: { color: "#dc2626" },
  },
};



function formatDepartureDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString(undefined, { day: "2-digit", month: "long", year: "numeric" });
}

function BookingPage() {
  return (
    <Elements stripe={stripePromise}>
      <BookingForm />
    </Elements>
  );
}

function BookingForm() {
  const trip = Route.useLoaderData();
  const { date: selectedDate, tourId: selectedTourId } = Route.useSearch();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [method, setMethod] = useState<Method>("card");
  // Trip Registration requires being logged in. `null` = not checked yet
  // (avoids an SSR/client hydration mismatch, since auth lives in
  // localStorage — unavailable during server render).
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const user = getUser();

  useEffect(() => {
    setLoggedIn(isLoggedIn());
  }, []);

  // Synchronize with the actual We Travel departure the user picked on the trip page,
  // rather than trusting the raw query string on its own. The API can include
  // past-dated departures (kept visible for the CRM's calendar), so also guard
  // against someone landing here with an already-departed date/tourId.
  const now = Date.now();
  const departure = trip.departures?.find(
    (d) =>
      new Date(d.date).getTime() >= now &&
      ((selectedTourId && d.tourId === selectedTourId) || (selectedDate && d.date === selectedDate)),
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    try {
      const booking = await createBooking({
        tripSlug: trip.slug,
        name,
        email,
        phone: String(form.get("phone") ?? ""),
        travelers: Number(form.get("travelers") ?? 1),
        paymentMethod: method,
        tourId: departure?.tourId,
        departureDate: departure?.date ?? selectedDate,
        authToken: getToken() ?? undefined,
      });

      if (method === "card") {
        if (!booking.clientSecret) {
          throw new Error("Card payment couldn't be started for this trip. Please try bank transfer or contact us.");
        }
        if (!stripe || !elements) {
          throw new Error("Payment form is still loading — please try again in a moment.");
        }
        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
          throw new Error("Card details are missing. Please fill in your card and try again.");
        }
        const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(booking.clientSecret, {
          payment_method: { card: cardElement, billing_details: { name, email } },
        });
        if (stripeError) {
          throw new Error(stripeError.message ?? "Card payment failed. Please check your card details.");
        }
        if (paymentIntent?.status !== "succeeded") {
          throw new Error("Payment could not be completed. Please try again.");
        }
        await confirmBookingPayment(paymentIntent.id);
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PageFrame
      marquee="coral"
      marqueeMessage={`BOOK ${trip.destination.toUpperCase()} · ${trip.dates.toUpperCase()} · SECURE YOUR SPOT · LIMITED GROUP SIZE`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] border-b border-[var(--ink)]">
        {/* Booking + payment form */}
        <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--ink)]">
          {loggedIn === false ? (
            <div className="flex flex-col gap-4 items-start">
              <span className="inline-block w-fit bg-[var(--coral)] text-[var(--paper)] border border-[var(--ink)] px-3 py-1 text-[10px] tracking-[0.22em] uppercase">
                Login required
              </span>
              <h2 className="text-2xl md:text-3xl font-bold uppercase leading-[0.95]">
                Log in to register for this trip.
              </h2>
              <p className="text-sm leading-relaxed max-w-md">
                Creating a free account takes a minute and lets us keep your booking details, payment
                status, and travel documents in one place.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <Link
                  to="/login"
                  search={{ redirect: `/book/${trip.slug}${selectedDate ? `?date=${selectedDate}` : ""}` }}
                  className="btn-coral btn-coral-hover"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  search={{ redirect: `/book/${trip.slug}${selectedDate ? `?date=${selectedDate}` : ""}` }}
                  className="text-[11px] tracking-[0.22em] uppercase hover:underline"
                >
                  Create an account
                </Link>
              </div>
            </div>
          ) : submitted ? (
            <div className="flex flex-col gap-4 items-start">
              <span className="inline-block w-fit bg-[var(--coral)] text-[var(--paper)] border border-[var(--ink)] px-3 py-1 text-[10px] tracking-[0.22em] uppercase">
                Request received
              </span>
              <h2 className="text-2xl md:text-3xl font-bold uppercase leading-[0.95]">
                Thanks — you're almost booked.
              </h2>
              <p className="text-sm leading-relaxed max-w-md">
                We've received your details for {trip.destination}. Our team will confirm availability
                against the {departure ? formatDepartureDate(departure.date) : trip.dates.toLowerCase()} departure and follow up by email
                {method === "bank"
                  ? " with wire transfer instructions and a booking reference."
                  : " to finalize your secure card payment."}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <CTAButton to="/trips">Browse more trips</CTAButton>
                <Link
                  to="/trips/$slug"
                  params={{ slug: trip.slug }}
                  className="text-[11px] tracking-[0.22em] uppercase hover:underline"
                >
                  Back to {trip.destination}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-8">
              <div>
                <div className={KICKER + " mb-4"}>01 / Traveler details</div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className={KICKER}>First Name <span className="text-[var(--coral)]">*</span></span>
                    <input required type="text" name="first_name" placeholder="Enter first name" className={FIELD_CLS} />
                  </label>
                  <label className="grid gap-2">
                    <span className={KICKER}>Last Name <span className="text-[var(--coral)]">*</span></span>
                    <input required type="text" name="last_name" placeholder="Enter last name" className={FIELD_CLS} />
                  </label>
                  <label className="grid gap-2">
                    <span className={KICKER}>Email <span className="text-[var(--coral)]">*</span></span>
                    <input required type="email" name="email" placeholder="Enter email" className={FIELD_CLS} />
                  </label>
                  <label className="grid gap-2">
                    <span className={KICKER}>Phone Number <span className="text-[var(--coral)]">*</span></span>
                    <input required type="tel" name="phone" placeholder="Enter phone number" className={FIELD_CLS} />
                  </label>

                  {/* Custom fields configured by the admin */}
                  {(trip.checkoutQuestions || []).map((q: any) => {
                    const inputName = `q_${q.id}`;
                    const isRequired = q.required;
                    const labelText = q.label;
                    
                    let type = "text";
                    if (labelText.toLowerCase().includes("email")) type = "email";
                    else if (labelText.toLowerCase().includes("phone") || labelText.toLowerCase().includes("tel")) type = "tel";
                    
                    if (q.type === "textarea" || labelText.toLowerCase().includes("note") || labelText.toLowerCase().includes("special request")) {
                      return (
                        <label key={q.id} className="grid gap-2 sm:col-span-2">
                          <span className={KICKER}>
                            {labelText} {isRequired && <span className="text-[var(--coral)]">*</span>}
                          </span>
                          <textarea
                            required={isRequired}
                            name={inputName}
                            placeholder={`Enter ${labelText.toLowerCase()}`}
                            rows={3}
                            className={FIELD_CLS}
                          />
                        </label>
                      );
                    }
                    
                    return (
                      <label key={q.id} className="grid gap-2">
                        <span className={KICKER}>
                          {labelText} {isRequired && <span className="text-[var(--coral)]">*</span>}
                        </span>
                        <input
                          required={isRequired}
                          type={type}
                          name={inputName}
                          placeholder={`Enter ${labelText.toLowerCase()}`}
                          className={FIELD_CLS}
                        />
                      </label>
                    );
                  })}

                  <label className="grid gap-2">
                    <span className={KICKER}>Travelers</span>
                    <input required type="number" min={1} defaultValue={1} name="travelers" className={FIELD_CLS} />
                  </label>
                </div>
              </div>

              <div>
                <div className={KICKER + " mb-4"}>02 / Payment method</div>
                <div className="grid gap-3 mb-6">
                  {(
                    [
                      { id: "card", label: "Credit / Debit Card" },
                      { id: "bank", label: "Bank Transfer" },
                    ] as const
                  ).map((m) => {
                    const active = method === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMethod(m.id)}
                        aria-pressed={active}
                        className={
                          "flex items-center justify-between border border-[var(--ink)] px-4 py-3 text-left transition-colors " +
                          (active
                            ? "bg-[var(--ink)] text-[var(--paper)]"
                            : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[oklch(0.97_0.008_235)]")
                        }
                      >
                        <span className="text-sm uppercase font-bold tracking-[0.05em]">{m.label}</span>
                        <span
                          aria-hidden
                          className={
                            "h-3 w-3 rounded-full border " +
                            (active ? "bg-[var(--paper)] border-[var(--paper)]" : "border-[var(--ink)]")
                          }
                        />
                      </button>
                    );
                  })}
                </div>

                {method === "card" ? (
                  <div className="grid gap-4">
                    <label className="grid gap-2">
                      <span className={KICKER}>Name on card</span>
                      <input required type="text" name="cardName" autoComplete="cc-name" className={FIELD_CLS} />
                    </label>
                    <label className="grid gap-2">
                      <span className={KICKER}>Card details</span>
                      <div className={FIELD_CLS + " normal-case"}>
                        <CardElement options={CARD_ELEMENT_OPTIONS} />
                      </div>
                    </label>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    <label className="grid gap-2">
                      <span className={KICKER}>Account holder name</span>
                      <input required type="text" name="bankAccountName" autoComplete="name" className={FIELD_CLS} />
                    </label>
                    <label className="grid gap-2">
                      <span className={KICKER}>IBAN / Account number</span>
                      <input required type="text" name="iban" className={FIELD_CLS} />
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="grid gap-2">
                        <span className={KICKER}>SWIFT / BIC</span>
                        <input required type="text" name="swift" className={FIELD_CLS} />
                      </label>
                      <label className="grid gap-2">
                        <span className={KICKER}>Bank name</span>
                        <input required type="text" name="bankName" className={FIELD_CLS} />
                      </label>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                      We'll email wire instructions and a booking reference after you submit. Your spot is
                      held for 48 hours pending transfer confirmation.
                    </p>
                  </div>
                )}
              </div>

              <div className={KICKER + " text-[var(--muted-foreground)]"}>
                Deposit due today · balance follows the payment schedule shown alongside
              </div>

              {error && (
                <div className="text-sm text-red-600 border border-red-600 px-3 py-2">{error}</div>
              )}

              <button
                type="submit"
                disabled={submitting || (method === "card" && !stripe)}
                className="btn-coral btn-coral-hover w-fit disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Confirm booking"} {!submitting && <span aria-hidden>→</span>}
              </button>
            </form>
          )}
        </div>

        {/* Your Booking summary */}
        <div>
          <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--ink)]">
            <img src={trip.image} alt={trip.destination} width={800} height={600} className="w-full h-full object-cover" />
          </div>
          <div className="p-6 md:p-10 flex flex-col gap-4">
            <Link
              to="/trips/$slug"
              params={{ slug: trip.slug }}
              className="text-[11px] tracking-[0.22em] uppercase hover:underline w-fit"
            >
              ← Back to trip
            </Link>
            <div className={KICKER}>Your booking</div>
            <h1 className="text-3xl md:text-4xl font-bold uppercase leading-[0.95]">{trip.destination}</h1>
            <div className={KICKER + " text-[var(--muted-foreground)]"}>
              {trip.dates}{trip.duration ? ` · ${trip.duration}` : ""}
            </div>

            {departure && (
              <div className="inline-flex items-center gap-2 w-fit bg-[var(--paleblue)] border border-[var(--ink)] px-3 py-2">
                <span className={KICKER}>Departure selected</span>
                <span className="text-sm font-bold">{formatDepartureDate(departure.date)}</span>
              </div>
            )}

            <div className={KICKER + " mt-2"}>Trip total</div>
            <div className="inline-block w-fit bg-[var(--coral)] text-[var(--paper)] px-3 py-1 text-3xl md:text-4xl font-bold">
              {trip.price}
            </div>
            <div className={KICKER}>per person</div>

            <div className="flex items-baseline justify-between border-t border-[var(--ink)] pt-3 mt-1">
              <span className={KICKER}>Processing fee</span>
              <span className="text-sm font-bold">€ 0</span>
            </div>

            {trip.bookingConditions && (
              <div className="mt-4">
                <div className={KICKER + " mb-2"}>Payment schedule</div>
                <ul className="grid gap-2 text-sm leading-relaxed">
                  {trip.bookingConditions.map((b) => <li key={b}>· {b}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

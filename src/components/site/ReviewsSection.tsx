import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchReviews, type SiteReview } from "@/lib/api";
import { subscribeRealtime } from "@/lib/realtime";

export type Review = { q: string; a: string };

const PAGE_SIZE = 4;

function toReview(r: SiteReview): Review {
  // Some entries already include a "Trip to " prefix in the trip title itself —
  // strip it so it isn't duplicated in the rendered attribution.
  const title = r.tripTitle.replace(/^trip to\s+/i, "");
  return { q: r.content, a: `Trip to ${title} — ${r.month} ${r.year}` };
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    fetchReviews().then((data) => setReviews(data.map(toReview)));
  }, []);

  // Live updates: a review created/edited/deleted from the WeTravel admin
  // refreshes this list instantly, without a manual refresh.
  useEffect(() => {
    return subscribeRealtime(({ event_type }) => {
      if (event_type === "review.created" || event_type === "review.updated" || event_type === "review.deleted") {
        fetchReviews().then((data) => setReviews(data.map(toReview)));
      }
    });
  }, []);

  if (reviews.length === 0) return null;

  const pageCount = Math.ceil(reviews.length / PAGE_SIZE);
  const visible = reviews.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const goPrev = () => setPage((p) => (p - 1 + pageCount) % pageCount);
  const goNext = () => setPage((p) => (p + 1) % pageCount);

  return (
    <section id="reviews" className="border-b border-[var(--ink)]">
      <div className="px-6 md:px-10 pt-6 md:pt-10 pb-6">
        <div className="text-[11px] tracking-[0.22em] uppercase mb-6">03 / Reviews</div>
        <div className="border border-[var(--ink)] bg-[var(--paleblue)] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <span className="text-6xl md:text-7xl font-bold leading-none">5.0</span>
            <div>
              <div className="flex gap-0.5 text-[var(--coral)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-[11px] tracking-[0.22em] uppercase font-bold">17 reviews on TripAdvisor</div>
            </div>
          </div>
          <a
            href="https://www.tripadvisor.es/Attraction_Review-g187497-d3916526-Reviews-Artchitectours-Barcelona_Catalonia.html"
            target="_blank"
            rel="noreferrer"
            className="btn-coral btn-coral-hover shrink-0"
          >
            Read reviews on TripAdvisor <span aria-hidden>→</span>
          </a>
        </div>
      </div>
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[var(--ink)]">
          {visible.map((r, i) => (
            <blockquote
              key={page * PAGE_SIZE + i}
              className="p-6 md:p-10 border-b md:border-b-0 border-[var(--ink)] [&:nth-child(-n+2)]:md:border-b [&:nth-child(odd)]:md:border-r flex flex-col justify-between gap-6"
            >
              <p className="text-lg uppercase leading-tight tracking-[0.02em]">"{r.q}"</p>
              <footer className="text-[11px] tracking-[0.22em] uppercase">{r.a}</footer>
            </blockquote>
          ))}
        </div>
        {pageCount > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={goPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--coral)] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={goNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--coral)] hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-2 py-4 border-t border-[var(--ink)]">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show page ${i + 1}`}
              onClick={() => setPage(i)}
              className={"h-1.5 w-6 rounded-full transition-colors " + (i === page ? "bg-[var(--coral)]" : "bg-[var(--ink)]/20")}
            />
          ))}
        </div>
      )}
    </section>
  );
}

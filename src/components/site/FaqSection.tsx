const FAQS = [
  {
    question: "What is Artchitectours?",
    answer:
      "Artchitectours is a travel agency specialized in architectural trips. Every itinerary is curated by architects and focuses on architecture, urbanism and design.",
  },
  {
    question: "How are the trips curated?",
    answer:
      "Trips are designed and led by architects who select buildings, studios and city routes with genuine architectural or urban-planning significance, rather than standard tourist stops.",
  },
  {
    question: "Can I join a scheduled group trip or book a custom itinerary?",
    answer:
      "Both are available. You can book a spot on a scheduled open departure, or contact Artchitectours to plan a custom architectural trip for your group.",
  },
  {
    question: "Which destinations does Artchitectours cover?",
    answer:
      "Artchitectours runs architectural trips across Europe, the Americas and Asia, including destinations such as Brazil, Japan, Spain, and the United States.",
  },
  {
    question: "How do I book a trip?",
    answer:
      "Open the Trips page, choose a scheduled or proposed trip, and follow the booking flow. For custom requests, use the Contact page to reach the team directly.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

// 3 on the left, 2 on the right — an even 2/3 split left an awkward empty gap
// on the right at wide viewport widths (the list was a single, width-capped
// column), so the FAQs are now split across two columns instead.
const LEFT_FAQS = FAQS.slice(0, 3);
const RIGHT_FAQS = FAQS.slice(3);

function FaqColumn({ items }: { items: typeof FAQS }) {
  return (
    <div className="divide-y divide-[var(--ink)] border-t border-[var(--ink)]">
      {items.map((f) => (
        <details key={f.question} className="group py-4">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-sm md:text-base font-bold uppercase tracking-[0.05em]">
            {f.question}
            <span
              aria-hidden
              className="shrink-0 transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-sm md:text-base leading-relaxed text-[var(--ink)]/85 font-medium">
            {f.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="border-b border-[var(--ink)] px-6 md:px-10 py-8 md:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <div className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-3">
        FAQ
      </div>
      <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] mb-6">
        Frequently asked questions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-20 gap-y-0">
        <FaqColumn items={LEFT_FAQS} />
        <FaqColumn items={RIGHT_FAQS} />
      </div>
    </section>
  );
}

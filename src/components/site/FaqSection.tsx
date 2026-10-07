export type FaqCopy = {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  faqs?: Array<{ question: string; answer: string }>;
};

const DEFAULT_FAQS = [
  {
    question: "Qu'est-ce qu'Artchitectours ?",
    answer:
      "Artchitectours est une agence de voyages spécialisée dans les voyages d'architecture. Chaque itinéraire est conçu par des architectes et axé sur l'architecture, l'urbanisme et le design.",
  },
  {
    question: "Comment les voyages sont-ils conçus ?",
    answer:
      "Les voyages sont conçus et guidés par des architectes qui sélectionnent des bâtiments, des agences et des parcours urbains à forte valeur architecturale.",
  },
  {
    question: "Puis-je rejoindre un voyage en groupe ou réserver un séjour sur mesure ?",
    answer:
      "Les deux sont possibles. Vous pouvez vous inscrire à un départ programmé ou contacter notre équipe pour concevoir un voyage d'architecture sur mesure pour votre groupe.",
  },
  {
    question: "Quelles destinations propose Artchitectours ?",
    answer:
      "Artchitectours propose des voyages d'architecture en Europe, en Amérique et en Asie, notamment au Brésil, au Japon, en Espagne et aux États-Unis.",
  },
  {
    question: "Comment réserver un voyage ?",
    answer:
      "Consultez la page Voyages, choisissez une date programmée et suivez le processus de réservation. Pour une demande sur mesure, contactez-nous directement via la page Contact.",
  },
];

function FaqColumn({ items }: { items: Array<{ question: string; answer: string }> }) {
  return (
    <div className="divide-y divide-[var(--ink)] border-t border-[var(--ink)]">
      {items.map((f, idx) => (
        <details key={idx} className="group py-4">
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

export function FaqSection({ copy }: { copy?: FaqCopy }) {
  const eyebrow = copy?.eyebrow || "FAQ";
  const heading = copy?.heading || "Questions fréquemment posées";
  const intro = copy?.intro;
  const items = copy?.faqs && copy.faqs.length > 0 ? copy.faqs : DEFAULT_FAQS;

  const mid = Math.ceil(items.length / 2);
  const leftFaqs = items.slice(0, mid);
  const rightFaqs = items.slice(mid);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <section className="border-b border-[var(--ink)] px-6 md:px-10 py-8 md:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {eyebrow && (
        <div className="text-xs md:text-sm font-bold tracking-[0.14em] uppercase text-[var(--ink)]/80 mb-3">
          {eyebrow}
        </div>
      )}
      <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] mb-4">
        {heading}
      </h2>
      {intro && (
        <p className="text-sm md:text-base text-[var(--ink)]/80 font-medium mb-6 max-w-3xl leading-relaxed">
          {intro}
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-20 gap-y-0">
        <FaqColumn items={leftFaqs} />
        <FaqColumn items={rightFaqs} />
      </div>
    </section>
  );
}

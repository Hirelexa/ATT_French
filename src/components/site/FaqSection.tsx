const FAQS = [
  {
    question: "Qu'est-ce qu'Artchitectours ?",
    answer:
      "Artchitectours est une agence de voyages spécialisée dans les voyages d'architecture. Chaque itinéraire est conçu par des architectes et axé sur l'architecture, l'urbanisme et le design.",
  },
  {
    question: "Comment les voyages sont-ils organisés ?",
    answer:
      "Les voyages sont conçus et guidés par des architectes experts qui sélectionnent des bâtiments, des studios et des parcours urbains d'une réelle importance architecturale.",
  },
  {
    question: "Puis-je rejoindre un voyage de groupe ou réserver un voyage sur mesure ?",
    answer:
      "Les deux options sont disponibles. Vous pouvez réserver votre place sur un départ programmé ou nous contacter pour organiser un voyage sur mesure pour votre groupe.",
  },
  {
    question: "Quelles sont les destinations couvertes par Artchitectours ?",
    answer:
      "Artchitectours propose des voyages d'architecture en Europe, aux Amériques et en Asie, notamment au Brésil, au Japon, en Espagne et aux États-Unis.",
  },
  {
    question: "Comment réserver un voyage ?",
    answer:
      "Consultez la page Voyages, choisissez un départ programmé et suivez le processus de réservation. Pour les demandes personnalisées, utilisez la page Contact.",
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

// 3 à gauche, 2 à droite — la liste sur une seule colonne laissait un grand
// vide inesthétique à droite sur les écrans larges.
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
        Faq
      </div>
      <h2 className="text-2xl md:text-4xl font-bold uppercase leading-[0.95] mb-6">
        Foire aux questions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-20 gap-y-0">
        <FaqColumn items={LEFT_FAQS} />
        <FaqColumn items={RIGHT_FAQS} />
      </div>
    </section>
  );
}

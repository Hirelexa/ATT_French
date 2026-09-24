import { CTAButton } from "./CTAButton";

export type BuildYourTripCopy = {
  heading?: string;
  subtitle?: string;
  intro?: string;
  steps?: { title: string; body: string }[];
  cta?: string;
};

const DEFAULT_STEPS = [
  { title: "Choisissez votre itinéraire", body: "Partez de l'un de nos itinéraires d'architecture et choisissez vos dates de voyage." },
  { title: "Sélectionnez vos hôtels", body: "Choisissez la catégorie d'hôtel et les chambres adaptées à vous et à votre groupe." },
  { title: "Ajoutez des options", body: "Personnalisez le voyage avec des options et indiquez le nombre de voyageurs." },
  { title: "Réservez en ligne", body: "Confirmez votre voyage sur mesure en ligne avec un acompte." },
];

const DEFAULT_HEADING = "Composez Votre Voyage";
const DEFAULT_SUBTITLE = "Vos dates, vos hôtels, votre itinéraire d'architecture";
const DEFAULT_INTRO = "Aucun départ programmé ne vous convient ? Partez de l'un de nos itinéraires et personnalisez-le.";
const DEFAULT_CTA = "Composez Votre Voyage";

// Text comes from the admin CMS (home page → "build_your_trip"); the defaults
// above keep the block intact if the CMS is unreachable or the section is empty.
export function BuildYourTripSection({ copy = {} }: { copy?: BuildYourTripCopy }) {
  const steps = copy.steps && copy.steps.length > 0 ? copy.steps : DEFAULT_STEPS;
  return (
    <section aria-labelledby="build-your-trip-heading" className="border-b border-[var(--ink)]">
      <div className="px-6 md:px-10 py-10 border-b border-[var(--ink)] text-center">
        <h2
          id="build-your-trip-heading"
          className="text-3xl md:text-5xl font-bold uppercase leading-[0.95]"
        >
          {copy.heading || DEFAULT_HEADING}
        </h2>
        <p className="mt-3 text-sm md:text-base uppercase tracking-[0.12em]">
          {copy.subtitle || DEFAULT_SUBTITLE}
        </p>
        <p className="mt-2 mx-auto max-w-2xl text-[11px] tracking-[0.22em] uppercase leading-relaxed">
          {copy.intro || DEFAULT_INTRO}
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--ink)] border-b border-[var(--ink)]">
        {steps.map((step, i) => (
          <li key={i} className="bg-[var(--paper)] px-6 py-6 md:py-8">
            <span className="inline-flex h-8 w-8 items-center justify-center bg-[var(--ink)] text-[var(--paper)] font-mono text-xs font-bold tracking-[0.1em]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-sm md:text-base font-bold uppercase tracking-[0.12em]">
              {step.title}
            </h3>
            <p className="mt-2 text-xs md:text-sm leading-relaxed text-[var(--ink)]/70">
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="px-6 md:px-10 py-8 md:py-10 flex justify-center">
        <CTAButton to="/make-your-own-trip">{copy.cta || DEFAULT_CTA}</CTAButton>
      </div>
    </section>
  );
}

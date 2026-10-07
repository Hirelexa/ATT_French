import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame } from "@/components/site/PageFrame";
import { ShieldCheck, FileText, Lock, Scale, Building2, Globe, Mail, Phone, MapPin, Cookie, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/legal-note")({
  head: () => ({
    meta: [
      { title: "Mentions Légales — Artchitectours" },
      {
        name: "description",
        content: "Mentions légales, conditions générales d'utilisation, propriété intellectuelle et protection des données pour Artchitectours Travel.",
      },
      { property: "og:title", content: "Mentions Légales — Artchitectours" },
      { property: "og:description", content: "Mentions légales et conditions d'utilisation d'Artchitectours." },
    ],
  }),
  component: LegalNotePage,
});

const MARQUEE = "MENTIONS LÉGALES · LEGAL NOTE · AVISO LEGAL · MENTIONS LÉGALES · LEGAL NOTE";

function LegalNotePage() {
  return (
    <PageFrame marquee="paper" marqueeMessage={MARQUEE}>
      {/* Header Banner */}
      <section className="bg-[var(--ink)] text-[var(--paper)] px-6 md:px-12 py-12 md:py-16 border-b border-[var(--ink)]">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-widest text-[#f05d3b]">
            <ShieldCheck className="w-4 h-4" />
            <span>Informations Officielles et Conditions Légales</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-tight">
            Mentions Légales
          </h1>
          <p className="text-sm md:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            Conformément à la réglementation sur les services de la société de l'information et du commerce électronique, ce document définit les conditions légales, la confidentialité et les droits de propriété intellectuelle applicables aux services d'Artchitectours.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-[var(--paper)] text-[var(--ink)]">
        <div className="max-w-5xl mx-auto space-y-12">

          {/* Section 1: Entity Identification */}
          <div className="p-6 md:p-8 rounded-xl border-2 border-[var(--ink)] bg-neutral-50 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-neutral-300 pb-4">
              <Building2 className="w-6 h-6 text-[#f05d3b]" />
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                1. Informations Générales et Titularité
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              Le site web et la plateforme de réservation sont exploités par <strong>Artchitectours Educational & Cultural Travel S.L.</strong>, une agence de voyages immatriculée spécialisée dans les voyages d'architecture, d'urbanisme et les circuits culturels à travers le monde.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm md:text-base">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-neutral-200">
                <ShieldCheck className="w-5 h-5 text-[#f05d3b] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-black">Licence Officielle</span>
                  <span className="text-neutral-600">Licence d'Agence GC-002148</span>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-neutral-200">
                <MapPin className="w-5 h-5 text-[#f05d3b] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-black">Siège Social</span>
                  <span className="text-neutral-600">Calle Aribau 240, 7º 2ª, 08006 Barcelone, Espagne</span>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-neutral-200">
                <Mail className="w-5 h-5 text-[#f05d3b] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-black">Courriel de Contact</span>
                  <a href="mailto:info@artchitectours.com" className="text-[#f05d3b] hover:underline font-medium">
                    info@artchitectours.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-neutral-200">
                <Phone className="w-5 h-5 text-[#f05d3b] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-black">Assistance Téléphonique</span>
                  <a href="tel:+34934141572" className="text-[#f05d3b] hover:underline font-medium">
                    +34 934 141 572
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Conditions of Use */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b-2 border-[var(--ink)] pb-3">
              <FileText className="w-6 h-6 text-[#f05d3b]" />
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                2. Conditions Générales d'Utilisation
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              L'accès et la navigation sur ce site confèrent la qualité d'Utilisateur, impliquant l'acceptation pleine et sans réserve de toutes les dispositions incluses dans ces Mentions Légales dès l'accès au site.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              L'Utilisateur s'engage à utiliser le site, ses services et ses contenus conformément à la législation en vigueur, à la bonne foi, à l'ordre public et aux usages établis. Il est interdit d'utiliser le site à des fins illicites ou préjudiciables à Artchitectours ou à des tiers.
            </p>
          </div>

          {/* Section 3: Intellectual Property */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b-2 border-[var(--ink)] pb-3">
              <Globe className="w-6 h-6 text-[#f05d3b]" />
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                3. Propriété Intellectuelle et Industrielle
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              L'ensemble des contenus de ce site web — notamment les textes, photographies d'architecture, logos, marques, icônes, code source, itinéraires et graphismes — sont la propriété exclusive d'<strong>Artchitectours</strong> ou font l'objet d'une autorisation d'utilisation, et sont protégés par les lois sur la propriété intellectuelle.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              Toute reproduction, distribution, communication publique ou transformation totale ou partielle des contenus sans l'autorisation écrite préalable d'Artchitectours est strictement interdite.
            </p>
          </div>

          {/* Section 4: User Responsibility */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b-2 border-[var(--ink)] pb-3">
              <AlertCircle className="w-6 h-6 text-[#f05d3b]" />
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                4. Responsabilité et Conduite de l'Utilisateur
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              L'Utilisateur s'engage à ne réaliser aucun comportement susceptible de porter atteinte à l'image, aux intérêts ou aux droits d'Artchitectours. Sont notamment interdits :
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700 pl-2">
              <li>L'utilisation d'outils automatisés d'extraction de données (web scraping) sans autorisation préalable.</li>
              <li>L'introduction de virus, programmes malveillants ou scripts destructeurs sur les systèmes du site.</li>
              <li>Les tentatives d'accès non autorisé aux serveurs, bases de données ou comptes utilisateurs.</li>
            </ul>
          </div>

          {/* Section 5: Limitation of Liability */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b-2 border-[var(--ink)] pb-3">
              <Scale className="w-6 h-6 text-[#f05d3b]" />
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                5. Exemption et Limitation de Responsabilité
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              Artchitectours met en œuvre toutes les mesures de sécurité et techniques nécessaires pour garantir le bon fonctionnement du site. Néanmoins, l'agence décline toute responsabilité en cas d'interruption de service, d'erreurs de réseau ou de pannes imputables à des tiers.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              Les liens hypertextes vers des sites tiers sont fournis uniquement à titre informatif. Artchitectours n'exerce aucun contrôle sur le contenu ou les politiques de confidentialité de ces plateformes externes.
            </p>
          </div>

          {/* Section 6: Data Protection & Privacy */}
          <div className="p-6 md:p-8 rounded-xl border-2 border-[var(--ink)] bg-neutral-900 text-white space-y-4">
            <div className="flex items-center gap-3 border-b border-neutral-700 pb-3">
              <Lock className="w-6 h-6 text-[#f05d3b]" />
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">
                6. Protection des Données et Confidentialité (RGPD)
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-200">
              Conformément au Règlement (UE) 2016/679 (RGPD), les données personnelles transmises via les formulaires de contact ou de réservation sont traitées avec une stricte confidentialité par Artchitectours.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-200">
              Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition sur vos données personnelles en envoyant une demande écrite à <a href="mailto:info@artchitectours.com" className="text-[#f05d3b] underline font-bold">info@artchitectours.com</a> accompagnés d'un justificatif d'identité.
            </p>
          </div>

          {/* Section 7: Cookies & Jurisdiction */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b-2 border-[var(--ink)] pb-3">
              <Cookie className="w-6 h-6 text-[#f05d3b]" />
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                7. Politique de Cookies et Juridiction Applicable
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              Ce site web utilise des cookies techniques et analytiques pour améliorer l'expérience de navigation et établir des statistiques de fréquentation. Vous pouvez configurer ou désactiver les cookies via les paramètres de votre navigateur.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700">
              Les présentes Mentions Légales sont régies par le droit espagnol. Tout litige relatif à l'utilisation du site sera soumis à la compétence exclusive des Tribunaux de <strong>Barcelone, Espagne</strong>.
            </p>
          </div>

          {/* Back Action */}
          <div className="pt-6 border-t border-neutral-300 flex justify-between items-center">
            <Link
              to="/"
              className="px-6 py-3 rounded-lg bg-[var(--ink)] text-[var(--paper)] font-bold uppercase tracking-wider text-sm hover:bg-[#f05d3b] transition-colors"
            >
              Retour à l'Accueil
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg border-2 border-[var(--ink)] font-bold uppercase tracking-wider text-sm hover:bg-neutral-100 transition-colors"
            >
              Contact & Demandes
            </Link>
          </div>

        </div>
      </section>
    </PageFrame>
  );
}

import { Check, Sparkle } from "@phosphor-icons/react/dist/ssr";
import SectionTitle from "./SectionTitle";
import StoreLinkButton from "./StoreLinkButton";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Mensuel",
    price: "4,99 €",
    period: "par mois",
    note: "Commence par 7 jours d'essai gratuit. Sans engagement.",
    cta: "Commencer l'essai gratuit",
    featured: false,
  },
  {
    name: "À vie",
    price: "24,99 €",
    period: "une seule fois",
    note: "Un paiement, aucun abonnement. Rentabilisé en 5 mois environ.",
    cta: "Débloquer à vie",
    featured: true,
    badge: "Le plus avantageux",
  },
];

const features = [
  "Budget prévisionnel par catégorie",
  "Catégories illimitées et personnalisables",
  "Dépenses récurrentes automatiques",
  "Bilan copain : semaine, mois, année",
  "Projets d'épargne perso et communs",
  "Alertes intelligentes de budget",
  "Historique complet, sans limite",
  "Toutes les futures mises à jour",
];

export default function Pricing() {
  return (
    <section id="premium" className="section-y scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          align="center"
          eyebrow="Tarifs"
          title="Une formule simple, tout inclus"
          description="Les deux formules débloquent toutes les fonctionnalités. Teste gratuitement pendant 7 jours, ou passe à vie en un paiement."
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              index={i}
              className={cn(
                "relative flex flex-col rounded-[2rem] p-8 sm:p-10",
                plan.featured
                  ? "bg-leaf-deep text-paper shadow-card"
                  : "border border-line bg-paper"
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                {plan.badge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">
                    <Sparkle weight="fill" className="size-3.5" />
                    {plan.badge}
                  </span>
                )}
              </div>

              <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="whitespace-nowrap font-display text-5xl font-bold leading-none tabular-nums sm:text-6xl">
                  {plan.price}
                </span>
                <span
                  className={plan.featured ? "text-paper/80" : "text-ink-soft"}
                >
                  {plan.period}
                </span>
              </p>
              <p
                className={cn(
                  "mt-4 leading-relaxed",
                  plan.featured ? "text-paper/90" : "text-ink-soft"
                )}
              >
                {plan.note}
              </p>

              <div className="min-h-8 flex-1" />
              <StoreLinkButton
                variant={plan.featured ? "sun" : "primary"}
                size="lg"
                className="w-full"
              >
                {plan.cta}
              </StoreLinkButton>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-4xl border-t border-line pt-10">
          <p className="font-display text-lg font-semibold text-ink">
            Inclus dans les deux formules
          </p>
          <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-ink">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf-tint text-leaf">
                  <Check weight="bold" className="size-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-ink-soft">
            Paiement sécurisé via l&apos;App Store ou Google Play. L&apos;abonnement
            s&apos;annule à tout moment depuis ton store.
          </p>
        </div>
      </div>
    </section>
  );
}

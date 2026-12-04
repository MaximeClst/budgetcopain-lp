import Link from "next/link";
import SectionTitle from "./SectionTitle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Budget Copain est-il disponible sur Android ?",
    a: "Oui. Budget Copain est disponible sur iPhone (App Store) et sur Android (Google Play), avec les mêmes fonctionnalités sur les deux.",
  },
  {
    q: "Combien coûte Budget Copain ?",
    a: "Deux formules au choix : l'abonnement à 4,99 €/mois, avec 7 jours d'essai gratuit, ou l'accès à vie à 24,99 € en un seul paiement, sans abonnement. Les deux débloquent toutes les fonctionnalités.",
  },
  {
    q: "Comment fonctionne l'essai gratuit ?",
    a: "L'abonnement mensuel commence par 7 jours d'essai gratuit. Tu peux tout tester, et si tu annules avant la fin de l'essai, tu ne paies rien. Sinon, l'abonnement démarre à 4,99 €/mois.",
  },
  {
    q: "Comment annuler mon abonnement ?",
    a: "L'abonnement se gère depuis ton store : sur iPhone, dans Réglages > ton nom > Abonnements ; sur Android, dans l'app Google Play > Profil > Paiements et abonnements > Abonnements. Tu gardes l'accès jusqu'à la fin de la période en cours. L'accès à vie est un achat unique : il n'y a rien à annuler.",
  },
  {
    q: "Que comprend Budget Copain ?",
    a: "Budget prévu par catégorie, suivi des dépenses et du reste à vivre, dépenses récurrentes, bilan de la semaine, du mois ou de l'année, projets d'épargne perso et communs, alertes intelligentes, catégories personnalisables et toutes les futures mises à jour.",
  },
  {
    q: "Comment fonctionnent les projets partagés ?",
    a: "Crée un projet Perso pour épargner seul, ou Commun pour partager un budget à plusieurs (voyage, coloc, mariage…). Invite tes proches avec un lien : chacun ajoute ses dépenses, et tout le monde voit la progression et qui a payé quoi. Tu restes l'admin du projet.",
  },
  {
    q: "Est-ce que mes données sont privées ?",
    a: "Oui. Budget Copain ne se connecte pas à ta banque : tu saisis toi-même tes montants. Tes données sont chiffrées et ne sont jamais revendues à des tiers.",
  },
  {
    q: "Comment restaurer un achat ?",
    a: "Ouvre l'écran Premium dans l'app et appuie sur « Restaurer », en bas de l'écran. Ton accès est restauré si tu utilises le même compte Apple ou Google que lors de l'achat.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section-y scroll-mt-20 bg-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionTitle eyebrow="FAQ" title="Questions fréquentes" />
            <p className="mt-5 max-w-[36ch] leading-relaxed text-ink-soft">
              Une autre question ? Écris-nous depuis la page{" "}
              <Link
                href="/support"
                className="font-semibold text-leaf underline decoration-leaf/30 underline-offset-4 hover:decoration-leaf"
              >
                Support
              </Link>
              .
            </p>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          className="border-t border-line lg:col-span-8"
        >
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

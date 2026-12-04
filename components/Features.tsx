import SectionTitle from "./SectionTitle";
import { Card } from "@/components/ui/card";
import {
  BarChart3,
  BellRing,
  Palette,
  PieChart,
  Receipt,
  Repeat,
  Users,
  Wallet,
} from "lucide-react";

const features = [
  {
    icon: <PieChart className="h-6 w-6" strokeWidth={1.75} />,
    title: "Budget prévu par catégorie",
    description:
      "Indique tes revenus du mois, répartis-les entre loyer, courses, sorties… et sache dès le départ combien tu peux dépenser partout.",
    highlight: true,
  },
  {
    icon: <Receipt className="h-6 w-6" strokeWidth={1.75} />,
    title: "Dépenses en 2 taps",
    description:
      "Ajoute une dépense ou une rentrée d'argent en quelques secondes. Chaque mouvement est rangé dans sa catégorie.",
  },
  {
    icon: <Wallet className="h-6 w-6" strokeWidth={1.75} />,
    title: "Ton reste à vivre",
    description:
      "Budget du mois, dépensé, restant : tu vois en un coup d'œil ce qu'il te reste jusqu'à la fin du mois.",
  },
  {
    icon: <Repeat className="h-6 w-6" strokeWidth={1.75} />,
    title: "Dépenses récurrentes",
    description:
      "Loyer, abonnements, assurance… Enregistre tes charges fixes une fois, elles sont comptées chaque mois automatiquement.",
  },
  {
    icon: <BarChart3 className="h-6 w-6" strokeWidth={1.75} />,
    title: "Ton bilan copain",
    description:
      "Semaine, mois ou année : tes dépenses par catégorie et leur évolution, pour voir où part vraiment ton argent.",
  },
  {
    icon: <Users className="h-6 w-6" strokeWidth={1.75} />,
    title: "Projets d'épargne partagés",
    description:
      "Voyage, mariage, coloc… Épargne seul ou à plusieurs : chacun ajoute ses dépenses et l'app calcule qui a payé quoi.",
  },
  {
    icon: <BellRing className="h-6 w-6" strokeWidth={1.75} />,
    title: "Alertes intelligentes",
    description:
      "Une alerte quand une catégorie approche de sa limite ou quand tes dépenses dépassent tes revenus. Tu corriges avant la fin du mois.",
  },
  {
    icon: <Palette className="h-6 w-6" strokeWidth={1.75} />,
    title: "Catégories à ton image",
    description:
      "Crée tes propres catégories avec l'emoji et la couleur de ton choix, et organise ton budget comme tu veux.",
  },
];

export default function Features() {
  return (
    <section id="avantages" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          tag="Fonctionnalités"
          title="Tout ce qu'il faut pour tenir ton budget"
          description="Planifie ton mois, suis tes dépenses et épargne pour tes projets — seul ou à plusieurs."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card
              key={f.title}
              className={`group gap-0 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card ${
                f.highlight
                  ? "border-primary/20 bg-linear-to-br from-primary/8 to-accent/8"
                  : "hover:border-primary/15"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                  f.highlight
                    ? "bg-linear-to-br from-primary to-accent text-white"
                    : "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white"
                }`}
              >
                {f.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {f.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

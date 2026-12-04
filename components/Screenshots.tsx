import Image from "next/image";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import configImg from "@/assets/images/v2-config-budget.jpg";
import mouvementsImg from "@/assets/images/v2-mouvements.jpg";
import projetImg from "@/assets/images/v2-nouveau-projet.jpg";
import statsImg from "@/assets/images/stats.jpg";

const screenshots = [
  {
    src: configImg,
    title: "Configure en 2 minutes",
    alt: "Configuration du budget : revenus mensuels et dépenses fixes",
  },
  {
    src: mouvementsImg,
    title: "Tous tes mouvements",
    alt: "Liste des mouvements du mois avec leur catégorie",
  },
  {
    src: statsImg,
    title: "Ton bilan copain",
    alt: "Bilan de la semaine : graphique des dépenses et répartition par catégorie",
  },
  {
    src: projetImg,
    title: "Tes projets d'épargne",
    alt: "Création d'un projet d'épargne commun avec un objectif de 8 000 €",
  },
];

export default function Screenshots() {
  return (
    <section className="section-y overflow-hidden bg-cream-2">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Aperçu"
          title="Configure ton budget, Copain fait les comptes"
          description="Une interface claire, pensée pour être ouverte tous les jours sans effort."
        />
      </div>

      <ol
        className="scrollbar-none mx-auto mt-14 flex max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible"
        aria-label="Captures d'écran de l'app"
      >
        {screenshots.map((s, i) => (
          <Reveal
            as="li"
            index={i}
            key={s.title}
            className="w-[68%] shrink-0 snap-start sm:w-[42%] lg:w-auto"
          >
            <div className="rounded-[2rem] bg-ink p-1.5 shadow-card">
              <Image
                src={s.src}
                alt={s.alt}
                sizes="(max-width: 640px) 68vw, (max-width: 1024px) 42vw, 300px"
                className="aspect-[9/19.5] w-full rounded-[1.65rem] object-cover object-top"
                placeholder="blur"
              />
            </div>
            <p className="mt-4 flex items-baseline gap-2.5 font-display text-lg font-semibold text-ink">
              <span className="text-sm tabular-nums text-leaf">
                0{i + 1}
              </span>
              {s.title}
            </p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

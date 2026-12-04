import Image from "next/image";
import { Target, UsersThree, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { Button } from "@/components/ui/button";
import apercuImg from "@/assets/images/projet-commun-apercu.png";
import depensesImg from "@/assets/images/projet-commun-depenses.png";
import membreImg from "@/assets/images/projet-commun-membre.png";
import copainCool from "@/assets/mascot/copain-cool.png";

const modes = [
  {
    icon: Target,
    title: "Projet perso",
    description:
      "Une cagnotte rien qu'à toi : fixe un objectif et suis ta progression.",
  },
  {
    icon: UsersThree,
    title: "Projet commun",
    description:
      "Vacances, coloc, sorties… chacun ajoute ses dépenses, tu vois combien chacun a dépensé et ce qu'il reste sur l'objectif.",
  },
];

const steps = [
  {
    title: "Crée ton projet",
    description: "Perso pour épargner seul, Commun pour partager à plusieurs.",
  },
  {
    title: "Invite tes proches",
    description: "Un lien unique, ils rejoignent en un tap. Tu restes l'admin.",
  },
  {
    title: "Suivez tout en temps réel",
    description: "L'app fait les totaux par membre et par catégorie.",
  },
];

const useCases = [
  "Voyage entre amis",
  "Vacances en groupe",
  "Coloc",
  "Cadeau commun",
  "Mariage",
];

const phones = [
  { src: apercuImg, alt: "Projet commun Voyage Bali : 2 537 € dépensés sur 5 000 €, 4 membres", offset: "lg:translate-y-16" },
  { src: depensesImg, alt: "Dépenses du projet classées par catégorie avec le nom de qui a payé", offset: "" },
  { src: membreImg, alt: "Détail des dépenses d'un membre du projet", offset: "lg:translate-y-24" },
];

export default function SharedGroups() {
  return (
    <section
      id="groupes"
      className="section-y scroll-mt-20 overflow-hidden bg-leaf text-paper"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionTitle
            tone="dark"
            eyebrow="Projets partagés"
            title="Épargnez à plusieurs, sans prise de tête"
            description="Pour épargner ensemble ou partager les dépenses d'un voyage, Budget Copain range chaque dépense et te montre qui a payé quoi."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {modes.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-paper/12 text-leaf-bright">
                  <Icon weight="duotone" className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-paper/90">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Exemples de projets">
            {useCases.map((u) => (
              <li
                key={u}
                className="rounded-full border border-paper/25 px-4 py-2 text-sm font-medium text-paper"
              >
                {u}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-7">
          <Image
            src={copainCool}
            alt=""
            width={120}
            height={125}
            className="bob absolute -top-12 right-4 z-10 w-20 sm:w-28 lg:-top-6 lg:right-0"
          />
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:pb-24">
            {phones.map((p, i) => (
              <Reveal key={p.alt} index={i} className={p.offset}>
                <div className="rounded-[1.6rem] bg-ink p-1 shadow-phone sm:rounded-[2rem] sm:p-1.5">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    sizes="(max-width: 1024px) 30vw, 230px"
                    className="aspect-[9/19.5] w-full rounded-[1.35rem] object-cover object-top sm:rounded-[1.65rem]"
                    placeholder="blur"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Étapes */}
      <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8 lg:mt-12">
        <ol className="grid gap-px overflow-hidden rounded-[2rem] bg-paper/15 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-leaf-deep p-7 sm:p-8">
              <span className="font-display text-5xl font-bold leading-none text-leaf-bright">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-paper/90">
                {s.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex max-w-[60ch] items-start gap-3 text-paper/85">
            <ShieldCheck weight="duotone" className="mt-0.5 size-6 shrink-0 text-leaf-bright" />
            Chaque membre voit les mêmes chiffres, en temps réel. Seul
            l&apos;admin gère le projet et ses membres.
          </p>
          <Button asChild variant="sun" size="md" className="shrink-0">
            <a href="#premium">Voir les tarifs</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

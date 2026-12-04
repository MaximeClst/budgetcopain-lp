import Image from "next/image";
import {
  ArrowsClockwise,
  Hand,
  Palette,
  BellRinging,
} from "@phosphor-icons/react/dist/ssr";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";
import copainSurprise from "@/assets/mascot/copain-surprise.png";

const categories = [
  { name: "Loyer", spent: 510, budget: 510 },
  { name: "Courses", spent: 212, budget: 300 },
  { name: "Sorties", spent: 64, budget: 120 },
  { name: "Transport", spent: 38, budget: 80 },
];

const week = [
  { d: "L", v: 82 },
  { d: "M", v: 34 },
  { d: "M", v: 51 },
  { d: "J", v: 12 },
  { d: "V", v: 96 },
  { d: "S", v: 140 },
  { d: "D", v: 27 },
];

const recurring = [
  { name: "Loyer", amount: "510 €", day: "le 1er" },
  { name: "Téléphone", amount: "35 €", day: "le 8" },
  { name: "Assurance", amount: "84 €", day: "le 12" },
];

const swatches = [
  "oklch(0.7 0.16 25)",
  "oklch(0.78 0.15 70)",
  "oklch(0.88 0.14 92)",
  "oklch(0.72 0.17 148)",
  "oklch(0.7 0.12 230)",
  "oklch(0.62 0.15 300)",
];

function Tile({
  className,
  index,
  children,
}: {
  className?: string;
  index: number;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      index={index}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8",
        className
      )}
    >
      {children}
    </Reveal>
  );
}

function TileText({
  title,
  children,
  dark = false,
}: {
  title: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div>
      <h3
        className={cn(
          "text-2xl font-bold leading-tight",
          dark ? "text-paper" : "text-ink"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-2.5 max-w-[42ch] leading-relaxed",
          dark ? "text-paper/80" : "text-ink-soft"
        )}
      >
        {children}
      </p>
    </div>
  );
}

export default function Features() {
  const max = Math.max(...week.map((w) => w.v));

  return (
    <section id="avantages" className="section-y scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            className="lg:col-span-7"
            eyebrow="Fonctionnalités"
            title="Tout ce qu'il faut pour tenir ton budget"
          />
          <p className="max-w-[44ch] text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:pb-2">
            Planifie ton mois, suis tes dépenses et épargne pour tes projets,
            seul ou à plusieurs.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:gap-5 md:grid-cols-6">
          {/* Budget par catégorie */}
          <Tile index={0} className="bg-paper shadow-soft md:col-span-4">
            <TileText title="Ton budget, prévu par catégorie">
              Indique tes revenus du mois, répartis-les entre loyer, courses,
              sorties… et sache dès le départ combien tu peux dépenser
              partout.
            </TileText>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {categories.map((c) => {
                const pct = Math.round((c.spent / c.budget) * 100);
                return (
                  <li key={c.name} className="rounded-2xl bg-cream p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-ink">{c.name}</span>
                      <span className="text-sm tabular-nums text-ink-soft">
                        {c.spent} € / {c.budget} €
                      </span>
                    </div>
                    <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-cream-2">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          pct >= 100 ? "bg-sun" : "bg-leaf"
                        )}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Tile>

          {/* Saisie */}
          <Tile index={1} className="bg-leaf-deep md:col-span-2">
            <Hand weight="duotone" className="size-9 text-leaf-bright" />
            <p className="mt-auto pt-10 font-display text-[clamp(4rem,9vw,6rem)] font-bold leading-none text-paper">
              2 taps
            </p>
            <div className="mt-4">
              <TileText title="Pour noter une dépense" dark>
                Une dépense ou une rentrée d&apos;argent en quelques secondes,
                rangée dans sa catégorie.
              </TileText>
            </div>
          </Tile>

          {/* Reste à vivre */}
          <Tile index={0} className="bg-sun md:col-span-2">
            <p className="text-sm font-semibold text-sun-ink">
              Il te reste ce mois-ci
            </p>
            <p className="mt-2 font-display text-[clamp(3rem,6vw,4.25rem)] font-bold leading-none tabular-nums text-ink">
              1 585 €
            </p>
            <div className="mt-auto pt-10">
              <h3 className="text-2xl font-bold leading-tight text-ink">
                Ton reste à vivre, en direct
              </h3>
              <p className="mt-2.5 leading-relaxed text-ink/75">
                Budget, dépensé, restant : tu sais où tu en es jusqu&apos;à la
                fin du mois.
              </p>
            </div>
          </Tile>

          {/* Bilan */}
          <Tile index={1} className="bg-paper shadow-soft md:col-span-4">
            <div className="grid gap-8 sm:grid-cols-5 sm:items-end">
              <div className="sm:col-span-2">
                <TileText title="Ton bilan copain">
                  Semaine, mois ou année : tes dépenses par catégorie et leur
                  évolution, pour voir où part vraiment ton argent.
                </TileText>
              </div>
              <div
                className="flex h-44 items-end gap-2 sm:col-span-3 sm:gap-3"
                aria-hidden
              >
                {week.map((w, i) => (
                  <div
                    key={i}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div
                      className={cn(
                        "w-full rounded-t-xl rounded-b-md",
                        w.v === max ? "bg-leaf" : "bg-leaf-tint"
                      )}
                      style={{ height: `${(w.v / max) * 140}px` }}
                    />
                    <span className="text-xs font-medium text-ink-soft">
                      {w.d}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Tile>

          {/* Récurrentes */}
          <Tile index={0} className="bg-leaf-tint md:col-span-2">
            <ArrowsClockwise weight="duotone" className="size-9 text-leaf" />
            <ul className="mt-6 divide-y divide-leaf/15">
              {recurring.map((r) => (
                <li
                  key={r.name}
                  className="flex items-baseline justify-between py-2.5"
                >
                  <span className="font-medium text-ink">{r.name}</span>
                  <span className="text-sm tabular-nums text-ink-soft">
                    {r.amount} · {r.day}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <TileText title="Tes dépenses récurrentes">
                Enregistre tes charges fixes une fois, elles sont comptées
                chaque mois.
              </TileText>
            </div>
          </Tile>

          {/* Alertes */}
          <Tile index={1} className="bg-paper shadow-soft md:col-span-2">
            <div className="flex items-start gap-3">
              <Image
                src={copainSurprise}
                alt=""
                width={72}
                height={66}
                className="w-16 shrink-0"
              />
              <div className="rounded-2xl rounded-tl-md bg-cream px-4 py-3 text-sm text-ink">
                <span className="flex items-center gap-1.5 font-semibold">
                  <BellRinging weight="fill" className="size-4 text-sun-ink" />
                  Courses à 90 %
                </span>
                <span className="text-ink-soft">
                  Encore 30 € jusqu&apos;à la fin du mois.
                </span>
              </div>
            </div>
            <div className="mt-auto pt-8">
              <TileText title="Des alertes avant le dérapage">
                Quand une catégorie approche de sa limite ou que tes dépenses
                dépassent tes revenus.
              </TileText>
            </div>
          </Tile>

          {/* Catégories */}
          <Tile index={2} className="bg-paper shadow-soft md:col-span-2">
            <Palette weight="duotone" className="size-9 text-leaf" />
            <div className="mt-6 flex flex-wrap gap-2.5" aria-hidden>
              {swatches.map((c) => (
                <span
                  key={c}
                  className="size-9 rounded-full ring-2 ring-paper"
                  style={{ background: c }}
                />
              ))}
            </div>
            <div className="mt-auto pt-8">
              <TileText title="Des catégories à ton image">
                Crée les tiennes, avec l&apos;icône et la couleur de ton choix.
              </TileText>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

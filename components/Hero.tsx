import Image from "next/image";
import StoreBadges from "./StoreBadges";
import Button from "./Button";
import { Badge } from "@/components/ui/badge";
import heroImg from "@/assets/images/v2-dashboard.jpg";

const floatingCards = [
  { emoji: "💶", label: "Reste à vivre", sub: "1 585 € ce mois", side: "left" },
  { emoji: "🔔", label: "Alerte courses", sub: "85 % du budget utilisé", side: "right" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-surface via-white to-white pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Décor d'arrière-plan */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-linear-to-br from-primary/20 via-accent/15 to-transparent blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="animate-fade-in-up text-center lg:text-left">
          <Badge
            variant="brand"
            className="mb-5 bg-white px-4 py-1.5 text-sm font-medium shadow-soft"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Disponible sur iOS et Android
          </Badge>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Sache enfin où part{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              ton argent.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted sm:text-xl lg:mx-0">
            Planifie ton budget par catégorie, note tes dépenses en deux taps et
            vois en un coup d&apos;œil ce qu&apos;il te reste — sans tableur ni
            prise de tête.
          </p>

          <StoreBadges className="mt-8" />

          <div className="mt-5 flex justify-center lg:justify-start">
            <Button href="#premium" variant="secondary" size="sm">
              Voir les tarifs
            </Button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5 text-sm text-muted lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-amber-400">★★★★★</span>
              <span className="font-medium text-foreground">5,0</span>
            </span>
            <span className="h-4 w-px bg-foreground/10" />
            <span>7 jours d&apos;essai gratuit</span>
            <span className="h-4 w-px bg-foreground/10" />
            <span>100 % privé</span>
          </div>
        </div>

        <div className="animate-fade-in-up-delay-2 relative flex justify-center">
          <div className="relative animate-float">
            <div className="absolute -inset-6 rounded-[3rem] bg-linear-to-br from-primary/25 to-accent/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.75rem] border border-white/60 bg-white p-2 shadow-card">
              <Image
                src={heroImg}
                alt="Budget Copain — Écran principal de l'app"
                width={300}
                height={600}
                className="rounded-[2.25rem]"
                priority
                placeholder="blur"
              />
            </div>
          </div>

          {/* Cartes flottantes */}
          {floatingCards.map((c) => (
            <div
              key={c.label}
              className={`absolute hidden items-center gap-3 rounded-2xl sm:flex border border-white/60 bg-white/90 px-4 py-3 shadow-card backdrop-blur ${
                c.side === "left"
                  ? "-left-2 top-[30%] sm:-left-6"
                  : "-right-2 bottom-20 sm:-right-6"
              }`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-xl">
                {c.emoji}
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">
                  {c.label}
                </p>
                <p className="text-xs text-muted">{c.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

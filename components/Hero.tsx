import Image from "next/image";
import {
  AndroidLogo,
  AppleLogo,
  BellRinging,
  ArrowDown,
  Wallet,
} from "@phosphor-icons/react/dist/ssr";
import StoreBadges from "./StoreBadges";
import heroImg from "@/assets/images/v2-dashboard.jpg";
import copainHappy from "@/assets/mascot/copain-happy.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-28 pb-20 sm:pt-36 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-y-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-x-10">
        {/* Texte */}
        <div className="lg:col-span-6 xl:col-span-6">
          <p
            className="rise inline-flex items-center gap-2 rounded-full bg-leaf-tint px-3.5 py-1.5 text-sm font-semibold text-leaf-deep"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <AppleLogo weight="fill" className="size-4" />
            <AndroidLogo weight="fill" className="size-4" />
            Disponible sur iOS et Android
          </p>

          <h1
            className="rise mt-6 text-[clamp(2.75rem,6.4vw,5rem)] font-bold leading-[0.98] text-ink"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Sache enfin où part{" "}
            <span className="relative whitespace-nowrap text-leaf">
              <span className="relative z-10">ton argent.</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-[0.08em] -z-0 h-[0.28em] rounded-full bg-sun/80"
              />
            </span>
          </h1>

          <p
            className="rise mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-soft sm:text-xl"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            Planifie ton budget par catégorie, note tes dépenses en deux taps et
            vois en un coup d&apos;œil ce qu&apos;il te reste. Sans tableur ni
            prise de tête.
          </p>

          <div className="rise mt-9" style={{ "--i": 3 } as React.CSSProperties}>
            <StoreBadges />
            <a
              href="#premium"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-leaf-deep underline decoration-leaf/30 underline-offset-4 transition-colors hover:decoration-leaf max-lg:flex max-lg:justify-center"
            >
              7 jours d&apos;essai gratuit, puis 4,99 €/mois
              <ArrowDown weight="bold" className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Visuel */}
        <div
          className="rise relative mx-auto w-full max-w-[30rem] lg:col-span-6 lg:max-w-none"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <div className="relative mx-auto w-full max-w-[34rem] pt-10">
            <div
              aria-hidden
              className="absolute inset-x-0 top-[16%] bottom-[-1.5rem] rounded-[3rem] bg-leaf"
            >
              <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_80%_15%,oklch(0.62_0.14_150)_0,transparent_55%)]" />
            </div>

            <Image
              src={copainHappy}
              alt=""
              width={140}
              height={138}
              priority
              className="bob absolute top-[12%] left-0 z-20 w-20 drop-shadow-[0_12px_16px_oklch(0.25_0.06_155/0.3)] sm:-left-4 sm:w-28"
            />

            {/* Téléphone */}
            <div className="relative z-10 mx-auto w-[64%] max-w-[19rem]">
              <div className="rounded-[2.6rem] bg-ink p-2 shadow-phone">
                <Image
                  src={heroImg}
                  alt="Écran d'accueil de Budget Copain : budget mensuel de 2 430 €, dépenses, revenus et reste du mois"
                  sizes="(max-width: 1024px) 60vw, 340px"
                  className="rounded-[2.1rem]"
                  priority
                  placeholder="blur"
                />
              </div>
            </div>

            {/* Pastilles */}
            <div className="absolute top-[30%] -right-3 z-20 hidden items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-card sm:flex lg:-right-8">
              <span className="flex size-10 items-center justify-center rounded-xl bg-leaf-tint text-leaf-deep">
                <Wallet weight="duotone" className="size-5" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-ink">
                  Reste à vivre
                </span>
                <span className="block text-xs text-ink-soft">
                  1 585 € ce mois
                </span>
              </span>
            </div>
            <div className="absolute bottom-[10%] -left-3 z-20 hidden items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-card sm:flex lg:-left-10">
              <span className="flex size-10 items-center justify-center rounded-xl bg-sun text-sun-ink">
                <BellRinging weight="duotone" className="size-5" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-ink">
                  Alerte courses
                </span>
                <span className="block text-xs text-ink-soft">
                  85 % du budget utilisé
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

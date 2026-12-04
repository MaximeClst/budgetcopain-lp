import Image from "next/image";
import StoreBadges from "./StoreBadges";
import logo from "@/assets/logo/Logo-bc.jpg";

export default function DownloadCTA() {
  return (
    <section id="telecharger" className="scroll-mt-20 bg-white pb-20 sm:pb-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-linear-to-br from-primary/10 via-surface to-accent/10 px-6 py-12 text-center shadow-soft sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
          />
          <Image
            src={logo}
            alt=""
            width={64}
            height={64}
            className="relative mx-auto rounded-2xl shadow-card"
          />
          <h2 className="relative mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Prêt à reprendre la main sur ton budget&nbsp;?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-pretty text-muted">
            Télécharge Budget Copain sur iPhone ou Android et profite de 7 jours
            d&apos;essai gratuit. Sans engagement.
          </p>
          <StoreBadges align="center" className="relative mt-8" />
        </div>
      </div>
    </section>
  );
}

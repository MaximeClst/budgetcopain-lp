import Image from "next/image";
import StoreBadges from "./StoreBadges";
import Reveal from "./Reveal";
import copainHappy from "@/assets/mascot/copain-happy.png";

export default function DownloadCTA() {
  return (
    <section id="telecharger" className="scroll-mt-20 bg-paper pb-[clamp(4.5rem,9vw,8rem)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-leaf px-7 py-14 text-paper sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="absolute -right-24 -bottom-32 size-[28rem] rounded-full bg-leaf-hover"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.02]">
                Prêt à reprendre la main sur ton budget&nbsp;?
              </h2>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-paper/90">
                Télécharge Budget Copain sur iPhone ou Android et profite de 7
                jours d&apos;essai gratuit. Sans engagement.
              </p>
              <StoreBadges align="start" className="mt-9" />
            </div>
            <div className="hidden justify-center lg:col-span-4 lg:flex">
              <Image
                src={copainHappy}
                alt=""
                width={240}
                height={237}
                className="bob w-52 drop-shadow-[0_24px_24px_oklch(0.25_0.06_155/0.35)]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

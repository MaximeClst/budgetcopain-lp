import configImg from "@/assets/images/v2-config-budget.jpg";
import mouvementsImg from "@/assets/images/v2-mouvements.jpg";
import projetImg from "@/assets/images/v2-nouveau-projet.jpg";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { Card } from "@/components/ui/card";
import statsImg from "@/assets/images/stats.jpg";

const screenshots = [
  { src: configImg, alt: "Revenus et dépenses fixes" },
  { src: mouvementsImg, alt: "Tous tes mouvements" },
  { src: statsImg, alt: "Ton bilan copain" },
  { src: projetImg, alt: "Projets d'épargne" },
];

export default function Screenshots() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          tag="Aperçu"
          title="Un design pensé pour la simplicité"
          description="Configure ton budget en 2 minutes, puis laisse Budget Copain faire les comptes."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {screenshots.map((s, i) => (
            <Card
              key={s.alt}
              className="group gap-0 overflow-hidden p-2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
            >
              <div className="relative aspect-9/19 overflow-hidden rounded-xl bg-linear-to-b from-primary/10 to-accent/10">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 25vw"
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </div>
              <p className="mt-2 text-center text-xs font-medium text-muted">
                {s.alt}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

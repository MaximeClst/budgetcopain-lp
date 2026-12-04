import { Card } from "@/components/ui/card";

const stats = [
  { value: "5,0 ★", label: "Note sur l'App Store" },
  { value: "4,99 €", label: "Par mois, ou 24,99 € à vie" },
  { value: "7 jours", label: "D'essai gratuit" },
  { value: "100 %", label: "Privé & chiffré" },
];

export default function SocialProof() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Card className="grid grid-cols-2 gap-4 bg-surface p-6 sm:gap-6 md:grid-cols-4 md:p-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="bg-linear-to-r from-primary to-accent bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}

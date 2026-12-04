import {
  Star,
  Gift,
  LockKey,
  DeviceMobile,
} from "@phosphor-icons/react/dist/ssr";

const items = [
  { icon: Star, label: "Noté 5,0 sur l'App Store" },
  { icon: Gift, label: "7 jours d'essai gratuit" },
  { icon: DeviceMobile, label: "iPhone et Android" },
  { icon: LockKey, label: "Aucun accès à ta banque" },
];

export default function SocialProof() {
  return (
    <section aria-label="En bref" className="border-y border-line bg-paper">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-5 py-7 sm:px-8 lg:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-3 text-sm font-medium text-ink sm:text-base lg:justify-center"
          >
            <Icon weight="duotone" className="size-6 shrink-0 text-leaf" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}

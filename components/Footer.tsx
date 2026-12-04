import logo from "@/assets/logo/Logo-bc.jpg";
import Image from "next/image";
import Link from "next/link";
import StoreBadges from "./StoreBadges";
import { NAV_LINKS } from "@/lib/constants";

const legalLinks = [
  { label: "Confidentialité", href: "/privacy" },
  { label: "Conditions (CGU/CGV)", href: "/cgv" },
  { label: "Support", href: "/support" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Identité */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 font-display text-xl font-bold text-ink">
              <Image
                src={logo}
                alt="Budget Copain"
                width={32}
                height={32}
                className="rounded-lg"
              />
              Budget Copain
            </div>
            <p className="mt-4 max-w-sm leading-relaxed text-ink-soft">
              Ton pote pour gérer ton budget. Planifie, suis tes dépenses et
              épargne à plusieurs, sur iPhone et Android.
            </p>
            <StoreBadges className="mt-6" align="start" />
          </div>

          {/* Produit */}
          <div>
            <h3 className="font-display text-base font-semibold text-ink">Produit</h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-soft transition-colors hover:text-leaf"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h3 className="font-display text-base font-semibold text-ink">Légal</h3>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-soft transition-colors hover:text-leaf"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-8 text-sm text-ink-soft sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} Budget Copain. Tous droits réservés.
          </span>
          <span>Fait avec soin pour t&apos;aider à mieux gérer ton argent.</span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { List } from "@phosphor-icons/react/dist/ssr";
import { NAV_LINKS } from "@/lib/constants";
import StoreLinkButton from "./StoreLinkButton";
import { AppStoreBadge, GooglePlayBadge } from "./StoreBadges";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/logo/Logo-bc.jpg";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-xl font-bold text-ink"
        >
          <Image
            src={logo}
            alt="Budget Copain"
            width={32}
            height={32}
            className="rounded-lg"
          />
          Budget Copain
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <StoreLinkButton size="sm">Télécharger</StoreLinkButton>
        </nav>

        {/* Menu mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className="flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream-2 md:hidden"
              aria-label="Ouvrir le menu"
            >
              <List weight="bold" className="size-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-cream p-0">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2 text-lg">
                <Image
                  src={logo}
                  alt="Budget Copain"
                  width={28}
                  height={28}
                  className="rounded-lg"
                />
                Budget Copain
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col px-4">
              {NAV_LINKS.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    className="border-b border-line py-4 font-display text-lg font-semibold text-ink transition-colors hover:text-leaf"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="flex flex-col gap-3 px-4 pt-4">
              <p className="text-sm font-medium text-ink-soft">
                Télécharge Budget Copain
              </p>
              <AppStoreBadge className="w-full justify-center" />
              <GooglePlayBadge className="w-full justify-center" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

export type Platform = "ios" | "android" | "other";

function detectPlatform(): Platform {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (
    /iphone|ipad|ipod/i.test(ua) ||
    (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
  )
    return "ios";
  return "other";
}

// La plateforme ne change pas pendant la visite : rien à écouter.
const subscribe = () => () => {};

/**
 * Détecte la plateforme du visiteur (côté client) pour envoyer directement
 * vers le bon store. Sur desktop (ou avant hydratation), on renvoie vers la
 * section de téléchargement qui affiche les deux badges.
 */
export function useStoreUrl(fallback = "/#telecharger") {
  const platform = useSyncExternalStore(subscribe, detectPlatform, () => "other" as Platform);

  const url =
    platform === "android"
      ? GOOGLE_PLAY_URL
      : platform === "ios"
        ? APP_STORE_URL
        : fallback;

  return { platform, url, external: platform !== "other" };
}

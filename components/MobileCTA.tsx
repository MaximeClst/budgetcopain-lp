"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useStoreUrl } from "@/lib/useStoreUrl";
import { AppleLogo, GooglePlayLogo } from "./StoreBadges";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);
  const { platform } = useStoreUrl();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showApple = platform !== "android";
  const showPlay = platform !== "ios";

  return (
    <div
      className={`fixed bottom-0 left-0 z-40 flex w-full gap-2 border-t border-line bg-cream/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      {showApple && (
        <Button asChild size="sm" className="flex-1">
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            <AppleLogo className="h-4 w-4" />
            {showPlay ? "App Store" : "Télécharger sur l'App Store"}
          </a>
        </Button>
      )}
      {showPlay && (
        <Button asChild size="sm" className="flex-1">
          <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
            <GooglePlayLogo className="h-4 w-4" />
            {showApple ? "Google Play" : "Télécharger sur Google Play"}
          </a>
        </Button>
      )}
    </div>
  );
}

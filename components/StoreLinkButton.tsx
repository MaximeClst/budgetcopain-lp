"use client";

import { Button } from "@/components/ui/button";
import { useStoreUrl } from "@/lib/useStoreUrl";

type Props = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "sun";
  size?: "sm" | "md" | "lg";
  className?: string;
};

/** Bouton qui ouvre le store du visiteur (App Store ou Google Play). */
export default function StoreLinkButton({
  children,
  variant = "primary",
  size = "md",
  className,
}: Props) {
  const { url, external } = useStoreUrl();
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={url}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    </Button>
  );
}

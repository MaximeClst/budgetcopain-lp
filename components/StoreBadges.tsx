import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" className={cn("fill-current", className)} aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-62.1 24-72.5-24 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

function GooglePlayLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path fill="#00D7FE" d="M48.3 22.6C41.9 29.4 38 40 38 53.7v404.6c0 13.7 3.9 24.3 10.3 31.1l1.6 1.6L276.6 264.3v-5.4L49.9 21z" />
      <path fill="#FFCE00" d="M352.1 339.9l-75.5-75.6v-5.4l75.6-75.6 1.7 1 89.5 50.9c25.6 14.5 25.6 38.3 0 52.8l-89.5 50.9z" />
      <path fill="#FF3A44" d="M353.8 338.9L276.6 261.6 48.3 489.9c8.4 8.9 22.4 10 38.1 1.1l267.4-152.1" />
      <path fill="#00F076" d="M353.8 184.3L86.4 32.3c-15.7-8.9-29.7-7.8-38.1 1.1l228.3 228.2z" />
    </svg>
  );
}

const badgeClass =
  "inline-flex h-12 min-w-[9.75rem] items-center gap-2.5 rounded-xl border border-paper/15 bg-ink px-3 text-paper transition-transform duration-300 ease-(--ease-out-quint) hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-leaf-bright sm:h-14 sm:min-w-[11.5rem] sm:gap-3 sm:px-4";

export function AppStoreBadge({ className }: { className?: string }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Télécharger dans l'App Store"
      className={cn(badgeClass, className)}
    >
      <AppleLogo className="h-6 w-6 sm:h-7 sm:w-7" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[10px] font-normal sm:text-[11px]">Télécharger dans</span>
        <span className="-mt-0.5 text-base font-semibold tracking-tight sm:text-lg">l&apos;App Store</span>
      </span>
    </a>
  );
}

export function GooglePlayBadge({ className }: { className?: string }) {
  return (
    <a
      href={GOOGLE_PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Disponible sur Google Play"
      className={cn(badgeClass, className)}
    >
      <GooglePlayLogo className="h-6 w-6 sm:h-7 sm:w-7" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[10px] font-normal sm:text-[11px] uppercase tracking-wide">Disponible sur</span>
        <span className="-mt-0.5 text-base font-semibold tracking-tight sm:text-lg">Google Play</span>
      </span>
    </a>
  );
}

export default function StoreBadges({
  className,
  align = "responsive",
}: {
  className?: string;
  /** responsive : centré sur mobile, aligné à gauche à partir de lg */
  align?: "responsive" | "start" | "center";
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2.5 sm:gap-3",
        align === "center"
          ? "justify-center"
          : align === "start"
            ? "justify-start"
            : "justify-center lg:justify-start",
        className
      )}
    >
      <AppStoreBadge />
      <GooglePlayBadge />
    </div>
  );
}

export { AppleLogo, GooglePlayLogo };

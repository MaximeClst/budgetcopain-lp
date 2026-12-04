import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionTitleProps) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 text-sm font-semibold",
            dark ? "text-leaf-bright" : "text-leaf"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05]",
          dark ? "text-paper" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-[56ch] text-lg leading-relaxed",
            align === "center" && "mx-auto",
            dark ? "text-paper/80" : "text-ink-soft"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

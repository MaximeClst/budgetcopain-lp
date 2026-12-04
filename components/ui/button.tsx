import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[background-color,border-color,transform,filter] duration-300 ease-(--ease-out-quint) disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
  {
    variants: {
      variant: {
        primary:
          "rounded-full bg-leaf text-paper shadow-soft hover:bg-leaf-hover active:scale-[0.98]",
        secondary:
          "rounded-full bg-paper text-leaf-deep border border-line hover:border-leaf/40 hover:bg-leaf-tint active:scale-[0.98]",
        outline:
          "rounded-full bg-transparent text-ink border border-ink/15 hover:border-ink/30 hover:bg-cream-2 active:scale-[0.98]",
        sun: "rounded-full bg-sun text-ink hover:brightness-95 active:scale-[0.98]",
        ghost: "rounded-md hover:bg-cream-2 hover:text-ink",
        link: "text-leaf underline-offset-4 hover:underline",
      },
      size: {
        sm: "min-h-11 px-5 text-sm",
        md: "min-h-12 px-6 text-base",
        lg: "min-h-14 px-8 text-lg",
        icon: "size-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

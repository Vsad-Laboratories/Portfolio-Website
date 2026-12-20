import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]",
  {
    variants: {
      variant: {
        default: "btn-ember btn-base",
        ghost: "btn-ghost btn-base",
        secondary:
          "btn-base border border-[var(--line)] bg-[#0b0b0b] text-[var(--ink)] hover:border-[var(--line-strong)] hover:bg-[#121212]",
        outline:
          "btn-base border border-[var(--line-strong)] bg-transparent text-[var(--ink)] hover:border-white/40 hover:bg-white/5",
        link: "link-underline p-0 text-sm text-[var(--ink)]",
        icon: "inline-flex size-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/[0.025] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-white/[0.07]",
      },
      size: {
        default: "min-h-[46px] px-5",
        sm: "min-h-[40px] px-4 text-[13px]",
        lg: "min-h-[52px] px-6 text-[15px]",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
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

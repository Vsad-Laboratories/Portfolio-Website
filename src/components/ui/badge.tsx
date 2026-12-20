import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] whitespace-nowrap transition-colors [&>svg]:size-3 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "border-[var(--ember)]/35 bg-[var(--ember)]/10 text-[var(--ember-soft)]",
        outline: "border-[var(--line)] bg-white/[0.02] text-[#c9c6bf]",
        muted: "border-[var(--line)] bg-white/[0.03] text-[var(--muted-ink)]",
        signal: "border-[var(--signal)]/30 bg-[var(--signal)]/10 text-[var(--signal)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
  role?: "button" | "link";
  rel?: string;
  target?: string;
  onClick?: () => void;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
}

const VARIANTS = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
} as const;

const SIZES = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
} as const;

export function SiteButton({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
  role,
  rel,
  target,
  onClick,
  "aria-expanded": ariaExpanded,
  "aria-controls": ariaControls,
}: ButtonProps) {
  const classes = cn("btn", VARIANTS[variant], SIZES[size], className);

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        role={role}
        rel={rel}
        target={target}
        onClick={onClick}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

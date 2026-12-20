import { siGithub, siX, siYoutube, type SimpleIcon } from "simple-icons";

import { cn } from "@/lib/utils";

const ICONS: Record<"github" | "x" | "youtube", SimpleIcon> = {
  github: siGithub,
  x: siX,
  youtube: siYoutube,
};

export function BrandIcon({
  name,
  className,
}: {
  name: "github" | "x" | "youtube";
  className?: string;
}) {
  const icon = ICONS[name];
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0 fill-current", className)}
    >
      <path d={icon.path} />
    </svg>
  );
}

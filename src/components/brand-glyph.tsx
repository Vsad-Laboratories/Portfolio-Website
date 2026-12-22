export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M6.5 8 L14 21 L21.5 8"
        stroke="currentColor"
        strokeWidth="2.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="19" y="5.5" width="3.2" height="3.2" fill="currentColor" />
    </svg>
  );
}

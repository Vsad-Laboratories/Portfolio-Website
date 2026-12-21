export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <radialGradient id="vg-core" cx="40%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="55%" stopColor="#c9efe0" />
          <stop offset="100%" stopColor="#6fb79b" />
        </radialGradient>
        <linearGradient id="vg-beam" x1="14" y1="11" x2="14" y2="1" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bcebd9" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#9edfc5" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform="rotate(-28 14 14)">
        <path d="M14 1.5 L16.5 11.6 L11.5 11.6 Z" fill="url(#vg-beam)" />
        <path d="M14 26.5 L16.5 16.4 L11.5 16.4 Z" fill="url(#vg-beam)" />
      </g>
      <ellipse
        cx="14"
        cy="14"
        rx="11.2"
        ry="4.3"
        transform="rotate(-28 14 14)"
        stroke="rgba(158,223,197,0.42)"
        strokeWidth="1"
      />
      <ellipse
        cx="14"
        cy="14"
        rx="9.2"
        ry="3.4"
        transform="rotate(36 14 14)"
        stroke="rgba(243,241,234,0.22)"
        strokeWidth="1"
      />
      <circle cx="14" cy="14" r="4.1" fill="url(#vg-core)" />
      <circle cx="14" cy="14" r="4.1" stroke="rgba(243,241,234,0.6)" strokeWidth="0.8" />
    </svg>
  );
}

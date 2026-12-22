export function CapabilityGlyph({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="cap-glyph"
    >
      <rect
        x="0.5"
        y="0.5"
        width="63"
        height="63"
        rx="11"
        stroke="rgba(244,243,240,0.09)"
      />
      <g stroke="rgba(244,243,240,0.28)" strokeWidth="0.9">
        <path d="M8 0.5v6M0.5 8h6" />
        <path d="M56 0.5v6M63.5 8h-6" />
        <path d="M8 63.5v-6M0.5 56h6" />
        <path d="M56 63.5v-6M63.5 56h-6" />
      </g>

      {id === "systems" && (
        <>
          <g stroke="rgba(244,243,240,0.32)" strokeWidth="0.9">
            <path d="M24 20v-6M32 20v-6M40 20v-6" />
            <path d="M24 44v6M32 44v6M40 44v6" />
            <path d="M20 24h-6M20 32h-6M20 40h-6" />
            <path d="M44 24h6M44 32h6M44 40h6" />
          </g>
          <rect
            x="20"
            y="20"
            width="24"
            height="24"
            rx="3.5"
            stroke="rgba(158,223,197,0.68)"
            strokeWidth="1.1"
          />
          <rect x="26.5" y="26.5" width="11" height="11" rx="2" fill="#9edfc5" fillOpacity="0.72" />
          <path
            d="M11 11h8v4M53 53h-8v-4"
            stroke="rgba(158,223,197,0.5)"
            strokeWidth="1"
            className="glyph-dash"
          />
          <circle cx="11" cy="11" r="2" fill="#9edfc5" />
          <circle cx="53" cy="53" r="2" fill="rgba(244,243,240,0.7)" />
          <circle cx="32" cy="32" r="4.5" stroke="#0a0f0e" strokeWidth="1.4" />
        </>
      )}

      {id === "intelligence" && (
        <>
          <g stroke="rgba(244,243,240,0.26)" strokeWidth="0.9">
            <path d="M15 20 L31 14 M15 20 L31 32 M15 32 L31 14 M15 32 L31 32 M15 32 L31 50" />
            <path d="M15 44 L31 32 M15 44 L31 50" />
            <path d="M31 14 L49 24 M31 32 L49 24 M31 32 L49 40 M31 50 L49 40" />
          </g>
          <path
            d="M15 32 L31 32 L49 24"
            stroke="#9edfc5"
            strokeWidth="1.3"
            strokeDasharray="3 4"
            className="glyph-dash"
          />
          <g fill="#0a0f0e" stroke="rgba(244,243,240,0.55)" strokeWidth="1.1">
            <circle cx="15" cy="20" r="3" />
            <circle cx="15" cy="32" r="3.4" stroke="#9edfc5" fill="#14251f" />
            <circle cx="15" cy="44" r="3" />
            <circle cx="49" cy="24" r="3" />
            <circle cx="49" cy="40" r="3" />
          </g>
          <g fill="#0a0f0e" stroke="rgba(244,243,240,0.4)" strokeWidth="1">
            <circle cx="31" cy="14" r="2.4" />
            <circle cx="31" cy="50" r="2.4" />
          </g>
          <circle cx="31" cy="32" r="6.5" fill="rgba(158,223,197,0.12)" />
          <circle cx="31" cy="32" r="3.6" fill="#9edfc5" />
          <circle cx="49" cy="24" r="1.6" fill="#9edfc5" />
        </>
      )}

      {id === "security" && (
        <>
          <path
            d="M32 9 L50 15.5 V29.5 C50 41 42.5 49.5 32 54 C21.5 49.5 14 41 14 29.5 V15.5 Z"
            stroke="rgba(158,223,197,0.55)"
            strokeWidth="1.1"
          />
          <path
            d="M32 15 L45 19.5 V29.5 C45 38.5 39.5 45 32 48.8 C24.5 45 19 38.5 19 29.5 V19.5 Z"
            stroke="rgba(244,243,240,0.14)"
            strokeWidth="0.9"
            strokeDasharray="2 4"
            className="glyph-dash"
          />
          <rect
            x="26"
            y="27"
            width="12"
            height="10"
            rx="2"
            stroke="#9edfc5"
            strokeWidth="1.2"
          />
          <path
            d="M28.8 27v-2.6a3.2 3.2 0 0 1 6.4 0V27"
            stroke="#9edfc5"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="32" r="1.5" fill="#9edfc5" />
          <path
            d="M8 32h10M46 32h10"
            stroke="rgba(244,243,240,0.28)"
            strokeWidth="0.9"
          />
          <circle cx="8" cy="32" r="1.4" fill="rgba(244,243,240,0.55)" />
          <circle cx="56" cy="32" r="1.4" fill="rgba(244,243,240,0.55)" />
        </>
      )}

      {id === "product" && (
        <>
          <rect
            x="11"
            y="15"
            width="42"
            height="34"
            rx="4"
            stroke="rgba(244,243,240,0.4)"
            strokeWidth="1.1"
          />
          <path d="M11 23h42" stroke="rgba(244,243,240,0.18)" strokeWidth="0.9" />
          <g fill="rgba(244,243,240,0.42)">
            <circle cx="16" cy="19" r="1.1" />
            <circle cx="19.5" cy="19" r="1.1" />
            <circle cx="23" cy="19" r="1.1" />
          </g>
          <rect
            x="15"
            y="27"
            width="14"
            height="18"
            rx="2"
            fill="rgba(158,223,197,0.1)"
            stroke="rgba(158,223,197,0.38)"
            strokeWidth="0.9"
          />
          <path
            d="M33 29h14M33 33h10M33 37h12"
            stroke="rgba(244,243,240,0.24)"
            strokeWidth="1"
          />
          <path
            d="M20 35h4M22 33v4"
            stroke="rgba(158,223,197,0.65)"
            strokeWidth="1"
          />
          <path
            d="M38 38l8.5 3.4-3.7 1.5-1.5 3.7Z"
            fill="#9edfc5"
            stroke="#0a0f0e"
            strokeWidth="0.9"
            className="glyph-float"
          />
          <path
            d="M48 9l1.6 3.4L53 14l-3.4 1.6L48 19l-1.6-3.4L43 14l3.4-1.6Z"
            fill="rgba(244,243,240,0.55)"
          />
        </>
      )}
    </svg>
  );
}

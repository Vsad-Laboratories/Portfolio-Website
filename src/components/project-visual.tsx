import type { Project, ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";

type VisualKind = "compiler" | "terminal" | "trajectory" | "redaction" | "studio" | "neural";

const BY_SLUG: Record<string, VisualKind> = {
  sloter: "compiler",
  vam: "terminal",
  skytrace: "trajectory",
  "pii-redaction-suite": "redaction",
  "leed-studio": "studio",
  neurin: "neural",
};

const BY_CATEGORY: Record<ProjectCategory, VisualKind> = {
  Systems: "compiler",
  AI: "neural",
  Security: "redaction",
  Product: "studio",
  Games: "terminal",
};

const PAPER = "#f3f1ea";
const PAPER_MID = "rgba(243,241,234,0.3)";
const PAPER_STRONG = "rgba(243,241,234,0.58)";
const LINE = "rgba(243,241,234,0.12)";
const LINE_SOFT = "rgba(243,241,234,0.07)";
const ACCENT = "#9edfc5";
const ACCENT_LINE = "rgba(158,223,197,0.45)";
const ACCENT_SOFT = "rgba(158,223,197,0.13)";

function Halo({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.13" />
          <stop offset="55%" stopColor={ACCENT} stopOpacity="0.035" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="452" cy="150" r="210" fill={`url(#${id})`} />
    </>
  );
}

function Bar({
  x,
  y,
  w,
  h = 7,
  fill = PAPER_MID,
  opacity,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
  opacity?: number;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={opacity} />;
}

function CompilerVisual({ scope }: { scope: string }) {
  const clip = `${scope}-compiler-clip`;
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <rect x="238" y="72" width="192" height="336" />
        </clipPath>
      </defs>
      <Halo id={`${scope}-compiler-halo`} />

      {/* Input documents */}
      {[0, 1, 2].map((index) => {
        const y = 132 + index * 78;
        const active = index === 1;
        return (
          <g key={index}>
            <rect
              x="58"
              y={y}
              width="146"
              height="58"
              rx="7"
              fill={active ? ACCENT_SOFT : "rgba(243,241,234,0.025)"}
              stroke={active ? ACCENT_LINE : LINE}
            />
            <Bar x={74} y={y + 15} w={active ? 54 : 42} h={5} fill={active ? ACCENT : PAPER_MID} />
            <Bar x={74} y={y + 29} w={active ? 96 : 108} h={5} fill={PAPER_MID} opacity={0.75} />
            <Bar x={74} y={y + 42} w={active ? 72 : 64} h={5} fill={LINE} opacity={0.9} />
            <circle cx={190} cy={y + 17} r="2.4" fill={active ? ACCENT : PAPER_MID} />
          </g>
        );
      })}

      {/* Connectors */}
      <path d="M 204 161 H 238 Q 244 161 244 167 V 191 Q 244 197 238 197 H 238" fill="none" stroke={LINE} />
      <path d="M 204 239 H 250" fill="none" stroke={ACCENT_LINE} strokeWidth="1.3" strokeDasharray="5 6" className="pv-run pv-dash" />
      <path d="M 204 317 H 238 Q 244 317 244 311 V 287 Q 244 281 238 281" fill="none" stroke={LINE} />
      <circle cx={204} cy={239} r="2.5" fill={ACCENT} />

      {/* Stage pipeline */}
      <clipPath id={`${clip}-stage`}>
        <rect x="250" y="82" width="160" height="316" />
      </clipPath>
      <g clipPath={`url(#${clip}-stage)`}>
        {[0, 1, 2, 3].map((index) => {
          const y = 94 + index * 74;
          const active = index === 1;
          return (
            <g key={index}>
              <rect
                x="260"
                y={y}
                width="142"
                height="54"
                rx="8"
                fill={active ? ACCENT_SOFT : "rgba(243,241,234,0.02)"}
                stroke={active ? ACCENT_LINE : LINE}
              />
              <circle cx={282} cy={y + 27} r="8" fill="none" stroke={active ? ACCENT : PAPER_MID} strokeWidth="1.2" />
              <circle cx={282} cy={y + 27} r="2.6" fill={active ? ACCENT : PAPER_MID} />
              <Bar x={302} y={y + 18} w={active ? 56 : 42} h={5} fill={active ? ACCENT : PAPER_STRONG} />
              <Bar x={302} y={y + 32} w={74} h={4.5} fill={PAPER_MID} opacity={0.6} />
            </g>
          );
        })}
        <rect x="252" y="84" width="156" height="2" rx="1" fill={ACCENT} opacity="0.4" className="pv-run pv-scan" />
      </g>

      {/* Stage connectors */}
      {[0, 1, 2].map((index) => (
        <line
          key={index}
          x1="331"
          y1={148 + index * 74}
          x2="331"
          y2={168 + index * 74}
          stroke="rgba(243,241,234,0.2)"
          strokeWidth="1.2"
        />
      ))}

      {/* Output unit */}
      <g className="pv-run pv-float">
        <path d="M 402 258 H 430 Q 438 258 444 258" fill="none" stroke={ACCENT_LINE} strokeWidth="1.3" />
        <path
          d="M 402 233 H 424 Q 436 233 436 245 V 251"
          fill="none"
          stroke={LINE}
        />
        <rect x="446" y="180" width="132" height="132" rx="14" fill="rgba(9,11,13,0.7)" stroke={ACCENT_LINE} />
        <rect x="462" y="196" width="100" height="100" rx="9" fill={ACCENT_SOFT} stroke="rgba(158,223,197,0.22)" />
        {/* Emitted block */}
        <rect x="482" y="216" width="60" height="60" rx="8" fill="#0a0f0e" stroke={ACCENT_LINE} />
        <path d="M 494 246 L 506 232 L 522 240 L 534 220" fill="none" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={534} cy={220} r="2.6" fill={PAPER} />
        <Bar x={482} y={288} w={32} h={4} fill={PAPER_MID} opacity={0.55} />
        <Bar x={520} y={288} w={22} h={4} fill={ACCENT} opacity={0.6} />
      </g>

      <line x1="58" y1="400" x2="412" y2="400" stroke={LINE} />
      <circle cx="412" cy="400" r="2.4" fill={ACCENT} opacity="0.7" />
    </>
  );
}

function TerminalVisual({ scope }: { scope: string }) {
  const clip = `${scope}-terminal-clip`;
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <rect x="108" y="132" width="424" height="252" rx="8" />
        </clipPath>
      </defs>
      <Halo id={`${scope}-terminal-halo`} />

      <ellipse cx="320" cy="246" rx="248" ry="196" fill="none" stroke={LINE_SOFT} />

      <rect x="92" y="82" width="456" height="316" rx="14" fill="rgba(8,10,12,0.82)" stroke={PAPER_MID} />
      <line x1="92" y1="126" x2="548" y2="126" stroke={LINE} />
      <circle cx="120" cy="104" r="4.5" fill={ACCENT} />
      <circle cx="138" cy="104" r="4.5" fill={PAPER_MID} opacity="0.5" />
      <circle cx="156" cy="104" r="4.5" fill={PAPER_MID} opacity="0.3" />
      <rect x="266" y="96" width="108" height="16" rx="8" fill="rgba(243,241,234,0.045)" stroke={LINE} />
      <Bar x={288} y={102} w={64} h={4} fill={PAPER_MID} opacity={0.7} />

      <g clipPath={`url(#${clip})`}>
        {/* Prompt line */}
        <path d="M 126 156 L 138 164 L 126 172" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <Bar x={150} y={159} w={172} h={9} fill={PAPER_STRONG} />
        <Bar x={150} y={189} w={108} h={6} fill={PAPER_MID} opacity={0.65} />
        <Bar x={174} y={212} w={228} h={6} fill={PAPER_MID} opacity={0.55} />
        <Bar x={174} y={232} w={146} h={6} fill={LINE} opacity={0.9} />

        {/* Highlighted command output */}
        <rect x="120" y="260" width="232" height="34" rx="6" fill={ACCENT_SOFT} stroke="rgba(158,223,197,0.22)" />
        <circle cx="140" cy="277" r="4" fill={ACCENT} />
        <Bar x={156} y={273} w={124} h={6} fill={ACCENT} opacity={0.85} />
        <Bar x={292} y={273} w={44} h={6} fill={PAPER_MID} opacity={0.6} />

        <Bar x={126} y={316} w={206} h={6} fill={PAPER_MID} opacity={0.5} />
        <Bar x={150} y={338} w={92} h={6} fill={LINE} opacity={0.9} />
        <rect x="126" y="358" width="8" height="14" rx="2" fill={ACCENT} className="pv-run pv-blink" />

        <rect x="94" y="84" width="452" height="2" rx="1" fill={ACCENT} opacity="0.32" className="pv-run pv-scan" />
      </g>

      <g className="pv-run pv-float">
        <rect x="466" y="326" width="108" height="42" rx="9" fill="rgba(8,11,10,0.92)" stroke={ACCENT_LINE} />
        <circle cx="486" cy="347" r="4" fill={ACCENT} />
        <Bar x={500} y={340} w={44} h={4.5} fill={PAPER_STRONG} opacity={0.8} />
        <Bar x={500} y={351} w={28} h={4} fill={PAPER_MID} opacity={0.55} />
      </g>
    </>
  );
}

function TrajectoryVisual({ scope }: { scope: string }) {
  const clip = `${scope}-trajectory-clip`;
  const mainPath =
    "M 92 340 C 206 340 246 252 318 184 C 380 124 450 130 544 94";
  return (
    <>
      <defs>
        <radialGradient id={`${scope}-traj-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.3" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
        <clipPath id={clip}>
          <rect x="76" y="70" width="488" height="330" />
        </clipPath>
      </defs>
      <Halo id={`${scope}-traj-halo`} />

      {/* Ground reference */}
      <line x1="84" y1="360" x2="556" y2="360" stroke={LINE} />
      {[120, 200, 280, 360, 440, 520].map((x) => (
        <line key={x} x1={x} y1="356" x2={x} y2="364" stroke={LINE} />
      ))}

      {/* Secondary comparison arc */}
      <path
        d="M 92 340 C 214 336 278 276 352 256 C 424 236 486 208 544 164"
        fill="none"
        stroke={PAPER_MID}
        strokeWidth="1.2"
        strokeDasharray="3 7"
        opacity="0.55"
      />

      <g clipPath={`url(#${clip})`}>
        <path d={mainPath} fill="none" stroke={ACCENT_LINE} strokeWidth="1.6" />
        <path
          d={mainPath}
          fill="none"
          stroke={PAPER}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="18 190"
          className="pv-run pv-trace"
        />
      </g>

      {/* Launch point */}
      <circle cx="92" cy="340" r="15" fill="none" stroke={LINE} />
      <circle cx="92" cy="340" r="7" fill={ACCENT_SOFT} stroke={ACCENT_LINE} />
      <circle cx="92" cy="340" r="2.6" fill={PAPER} className="pv-run pv-pulse" />

      {/* Mid-flight marker */}
      <g className="pv-run pv-float">
        <circle cx="318" cy="184" r="17" fill={`url(#${scope}-traj-glow)`} />
        <circle cx="318" cy="184" r="5" fill={PAPER} />
        <circle cx="318" cy="184" r="11" fill="none" stroke={ACCENT_LINE} />
      </g>

      {/* Target */}
      <g>
        <circle cx="544" cy="94" r="44" fill={`url(#${scope}-traj-glow)`} />
        <circle cx="544" cy="94" r="26" fill="none" stroke={ACCENT_LINE} className="pv-run pv-pulse" />
        <circle cx="544" cy="94" r="14" fill="none" stroke={ACCENT} strokeWidth="1.4" />
        <circle cx="544" cy="94" r="3.4" fill={ACCENT} />
        <line x1="502" y1="94" x2="518" y2="94" stroke={ACCENT_LINE} />
        <line x1="570" y1="94" x2="586" y2="94" stroke={ACCENT_LINE} />
        <line x1="544" y1="52" x2="544" y2="68" stroke={ACCENT_LINE} />
        <line x1="544" y1="120" x2="544" y2="136" stroke={ACCENT_LINE} />
      </g>

      {/* Loose trail points */}
      <circle cx="218" cy="304" r="2" fill={PAPER_MID} className="pv-run pv-blink" />
      <circle cx="408" cy="146" r="2.2" fill={ACCENT} opacity="0.7" className="pv-run pv-blink" />
    </>
  );
}

function RedactionVisual({ scope }: { scope: string }) {
  const clipLeft = `${scope}-redact-left`;
  return (
    <>
      <defs>
        <clipPath id={clipLeft}>
          <rect x="70" y="110" width="222" height="264" rx="10" />
        </clipPath>
        <pattern id={`${scope}-redact-hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={ACCENT} strokeOpacity="0.65" strokeWidth="1.4" />
        </pattern>
      </defs>
      <Halo id={`${scope}-redact-halo`} />

      {/* Raw input */}
      <rect x="70" y="110" width="222" height="264" rx="10" fill="rgba(9,11,13,0.72)" stroke={PAPER_MID} opacity="0.95" />
      <Bar x={90} y={128} w={62} h={5} fill={PAPER_MID} opacity={0.7} />
      <line x1="70" y1="148" x2="292" y2="148" stroke={LINE} />

      <g clipPath={`url(#${clipLeft})`}>
        {[0, 1, 2, 3, 4, 5].map((index) => {
          const y = 172 + index * 34;
          return (
            <g key={index}>
              <circle cx={90} cy={y + 5} r="3" fill={PAPER_MID} opacity={index === 2 ? 0.7 : 0.35} />
              <Bar x={104} y={y + 1} w={index % 2 === 0 ? 58 : 72} h={5} fill={PAPER_MID} opacity={0.55} />
              <Bar x={104} y={y + 12} w={index % 2 === 0 ? 152 : 128} h={6} fill={PAPER_STRONG} opacity={0.7} />
              {index === 2 && (
                <rect x="104" y={y + 9} width="72" height="12" rx="3" fill={ACCENT_SOFT} stroke={ACCENT_LINE} strokeWidth="1" />
              )}
            </g>
          );
        })}
        <rect x="70" y="112" width="222" height="2" fill={ACCENT} opacity="0.38" className="pv-run pv-scan" />
      </g>

      {/* Flow */}
      <path d="M 306 242 H 356" fill="none" stroke={ACCENT_LINE} strokeWidth="1.4" strokeDasharray="6 7" className="pv-run pv-dash" />
      <path d="M 350 236 L 358 242 L 350 248" fill="none" stroke={ACCENT} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="331" cy="242" r="16" fill="rgba(9,11,13,0.9)" stroke={LINE} />
      <path d="M 325 242 H 337 M 331 236 V 248" stroke={ACCENT} strokeWidth="1.4" strokeLinecap="round" />

      {/* Sanitized output */}
      <rect x="366" y="110" width="216" height="264" rx="10" fill={ACCENT_SOFT} stroke={ACCENT_LINE} />
      <Bar x={386} y={128} w={54} h={5} fill={ACCENT} opacity={0.85} />
      <line x1="366" y1="148" x2="582" y2="148" stroke="rgba(158,223,197,0.2)" />

      {[0, 1, 2, 3, 4].map((index) => {
        const y = 174 + index * 38;
        const redacted = index !== 3;
        return (
          <g key={index}>
            <circle cx={386} cy={y + 7} r="3" fill={redacted ? ACCENT : PAPER_MID} opacity={redacted ? 0.85 : 0.4} />
            {redacted ? (
              <>
                <rect x="400" y={y} width={index === 1 ? 112 : 138} height="15" rx="4" fill="rgba(5,6,7,0.55)" stroke={ACCENT_LINE} />
                <rect x="400" y={y} width={index === 1 ? 112 : 138} height="15" rx="4" fill={`url(#${scope}-redact-hatch)`} opacity="0.5" />
              </>
            ) : (
              <>
                <Bar x={400} y={y + 2} w={56} h={5} fill={PAPER_MID} opacity={0.55} />
                <Bar x={400} y={y + 12} w={126} h={5} fill={PAPER_MID} opacity={0.4} />
              </>
            )}
            {redacted && (
              <path
                d={`M ${index === 1 ? 524 : 550} ${y + 7.5} l 4 -4 l 4 4`}
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.75"
              />
            )}
          </g>
        );
      })}

      <g className="pv-run pv-float">
        <rect x="468" y="386" width="114" height="38" rx="9" fill="rgba(8,11,10,0.94)" stroke={ACCENT_LINE} />
        <circle cx="488" cy="405" r="4" fill={ACCENT} />
        <Bar x={502} y={399} w={46} h={4.5} fill={PAPER_STRONG} opacity={0.75} />
        <Bar x={502} y={409} w={30} h={4} fill={PAPER_MID} opacity={0.5} />
      </g>
    </>
  );
}

function StudioVisual({ scope }: { scope: string }) {
  const clip = `${scope}-studio-clip`;
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <rect x="100" y="130" width="440" height="252" rx="4" />
        </clipPath>
      </defs>
      <Halo id={`${scope}-studio-halo`} />

      <rect x="76" y="84" width="488" height="312" rx="14" fill="rgba(8,10,12,0.84)" stroke={PAPER_MID} />
      <line x1="76" y1="130" x2="564" y2="130" stroke={LINE} />
      <circle cx="102" cy="107" r="4.5" fill={ACCENT} />
      <circle cx="120" cy="107" r="4.5" fill={PAPER_MID} opacity="0.5" />
      <circle cx="138" cy="107" r="4.5" fill={PAPER_MID} opacity="0.3" />
      <rect x="250" y="98" width="124" height="18" rx="9" fill="rgba(243,241,234,0.055)" stroke={LINE} />
      <Bar x={274} y={105} w={76} h={4} fill={PAPER_MID} opacity={0.7} />

      {/* Column dividers */}
      <line x1="192" y1="130" x2="192" y2="396" stroke={LINE} />
      <line x1="392" y1="130" x2="392" y2="396" stroke={LINE} />

      {/* File tree */}
      {[
        { y: 152, indent: 0, active: false, w: 38 },
        { y: 176, indent: 1, active: false, w: 46 },
        { y: 200, indent: 2, active: true, w: 64 },
        { y: 224, indent: 2, active: false, w: 52 },
        { y: 248, indent: 1, active: false, w: 42 },
        { y: 272, indent: 2, active: false, w: 58 },
        { y: 296, indent: 2, active: false, w: 44 },
      ].map((row) => (
        <g key={row.y}>
          {row.active && <rect x="88" y={row.y - 6} width="96" height="22" rx="4" fill={ACCENT_SOFT} />}
          <rect
            x={96 + row.indent * 11}
            y={row.y}
            width="5"
            height="5"
            rx="1.5"
            fill={row.active ? ACCENT : PAPER_MID}
            opacity={row.active ? 1 : 0.5}
          />
          <Bar
            x={107 + row.indent * 11}
            y={row.y}
            w={row.w}
            h={5}
            fill={row.active ? ACCENT : PAPER_MID}
            opacity={row.active ? 0.85 : 0.5}
          />
        </g>
      ))}
      <line x1="92" y1="326" x2="176" y2="326" stroke={LINE} />
      <circle cx="98" cy="346" r="3" fill={ACCENT} className="pv-run pv-pulse" />
      <Bar x={108} y={343} w={54} h={5} fill={PAPER_MID} opacity={0.55} />

      {/* Editor */}
      <g clipPath={`url(#${clip})`}>
        {[
          { y: 154, x: 214, w: 44, c: PAPER_MID, o: 0.5 },
          { y: 176, x: 228, w: 104, c: ACCENT, o: 0.7 },
          { y: 198, x: 244, w: 72, c: PAPER_STRONG, o: 0.75 },
          { y: 220, x: 244, w: 116, c: PAPER_MID, o: 0.6 },
          { y: 242, x: 260, w: 62, c: ACCENT, o: 0.55 },
          { y: 264, x: 244, w: 88, c: PAPER_MID, o: 0.55 },
          { y: 286, x: 228, w: 54, c: PAPER_MID, o: 0.5 },
          { y: 308, x: 214, w: 36, c: PAPER_MID, o: 0.42 },
          { y: 330, x: 228, w: 92, c: ACCENT, o: 0.6 },
        ].map((row, index) => (
          <g key={row.y}>
            <Bar x={206} y={row.y} w={9} h={4} fill={LINE} opacity={0.9} />
            <Bar x={row.x} y={row.y} w={row.w} h={6} fill={row.c} opacity={row.o} />
            {index === 3 && (
              <rect x={row.x + row.w + 8} y={row.y - 1} width="6" height="8" rx="1" fill={ACCENT} className="pv-blink" />
            )}
          </g>
        ))}
        <rect x="78" y="132" width="484" height="2" fill={ACCENT} opacity="0.28" className="pv-run pv-scan" />
      </g>

      {/* Command bar overlay */}
      <g className="pv-run pv-float">
        <rect x="204" y="340" width="176" height="32" rx="7" fill="rgba(7,9,10,0.94)" stroke={ACCENT_LINE} />
        <path d="M 218 351 L 225 356 L 218 361" fill="none" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <Bar x={234} y={353} w={88} h={5} fill={PAPER_STRONG} opacity={0.7} />
        <rect x="332" y={349} width="5" height="13" rx="1" fill={ACCENT} className="pv-run pv-blink" />
      </g>

      {/* Side chat */}
      <rect x="410" y="152" width="136" height="46" rx="9" fill="rgba(243,241,234,0.04)" stroke={LINE} />
      <Bar x={424} y={166} w={92} h={5} fill={PAPER_MID} opacity={0.65} />
      <Bar x={424} y={180} w={58} h={5} fill={PAPER_MID} opacity={0.4} />

      <rect x="410" y="214" width="136" height="62" rx="9" fill={ACCENT_SOFT} stroke={ACCENT_LINE} />
      <circle cx="426" cy="232" r="3.4" fill={ACCENT} />
      <Bar x={436} y={229} w={78} h={5} fill={ACCENT} opacity={0.75} />
      <Bar x={426} y={246} w={104} h={4.5} fill={PAPER_MID} opacity={0.6} />
      <Bar x={426} y={258} w={68} h={4.5} fill={PAPER_MID} opacity={0.45} />

      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect x={410 + index * 46} y="296" width="40" height="26" rx="6" fill="rgba(243,241,234,0.03)" stroke={LINE} />
          <Bar x={418 + index * 46} y={306} w={24} h={4} fill={PAPER_MID} opacity={0.6} />
        </g>
      ))}

      <circle cx="410" cy="346" r="3" fill={ACCENT} className="pv-run pv-blink" />
      <Bar x={420} y={343} w={68} h={5} fill={PAPER_MID} opacity={0.5} />
    </>
  );
}

function NeuralVisual({ scope }: { scope: string }) {
  const layers: { x: number; ys: number[] }[] = [
    { x: 124, ys: [132, 204, 276, 348] },
    { x: 252, ys: [104, 164, 224, 284, 344] },
    { x: 384, ys: [132, 214, 296, 376] },
    { x: 512, ys: [180, 250, 320] },
  ];
  const hotSet = new Set(["1-2", "2-1", "3-1"]);
  const edges: { x1: number; y1: number; x2: number; y2: number; hot: boolean }[] = [];
  layers.forEach((layer, li) => {
    const next = layers[li + 1];
    if (!next) return;
    layer.ys.forEach((y, yi) => {
      next.ys.forEach((ny, ni) => {
        if ((yi + ni + li) % 2 === 0 || (yi === ni && li === 1)) {
          edges.push({
            x1: layer.x,
            y1: y,
            x2: next.x,
            y2: ny,
            hot:
              (li === 1 && yi === 2 && ni === 1) ||
              (li === 2 && yi === 1 && ni === 1) ||
              (li === 0 && yi === 1 && ni === 2),
          });
        }
      });
    });
  });

  return (
    <>
      <defs>
        <radialGradient id={`${scope}-neural-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.45" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <Halo id={`${scope}-neural-halo`} />

      {/* Connective web */}
      {edges.map((edge, index) => (
        <line
          key={index}
          x1={edge.x1}
          y1={edge.y1}
          x2={edge.x2}
          y2={edge.y2}
          stroke={edge.hot ? ACCENT : PAPER_MID}
          strokeOpacity={edge.hot ? 0.55 : 0.2}
          strokeWidth={edge.hot ? 1.2 : 0.9}
          strokeDasharray={edge.hot ? "5 10" : undefined}
          className={edge.hot ? "pv-run pv-dash" : undefined}
        />
      ))}

      {/* Traveling signal along the primary chain */}
      <path
        d="M 124 204 L 252 224 L 384 214 L 512 250"
        fill="none"
        stroke={PAPER}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="14 150"
        className="pv-run pv-trace"
        opacity="0.9"
      />

      {layers.map((layer, li) =>
        layer.ys.map((y, yi) => {
          const key = `${li}-${yi}`;
          const hot = hotSet.has(key) || (li === 0 && yi === 1) || (li === 3 && yi === 1);
          return (
            <g key={key}>
              {hot && (
                <circle
                  cx={layer.x}
                  cy={y}
                  r="26"
                  fill={`url(#${scope}-neural-glow)`}
                  className="pv-run pv-pulse"
                />
              )}
              <circle
                cx={layer.x}
                cy={y}
                r={hot ? 8 : 5}
                fill={hot ? "#0f1a16" : "#0b0e10"}
                stroke={hot ? ACCENT : PAPER_MID}
                strokeWidth={hot ? 1.6 : 1.1}
              />
              {hot && <circle cx={layer.x} cy={y} r="2.8" fill={ACCENT} />}
            </g>
          );
        }),
      )}

      {/* Output trace card */}
      <g className="pv-run pv-float">
        <rect x="452" y="70" width="122" height="62" rx="10" fill="rgba(8,11,10,0.92)" stroke={ACCENT_LINE} />
        <Bar x={468} y={86} w={44} h={5} fill={PAPER_MID} opacity={0.6} />
        <Bar x={468} y={100} w={72} h={9} fill={ACCENT} opacity={0.85} />
        <circle cx="550" cy="118" r="3.4" fill={PAPER} className="pv-run pv-blink" />
      </g>

      <line x1="64" y1="416" x2="576" y2="416" stroke={LINE} />
      <Bar x={64} y={428} w={42} h={4} fill={PAPER_MID} opacity={0.4} />
      <Bar x={532} y={428} w={44} h={4} fill={ACCENT} opacity={0.45} />
    </>
  );
}

export function ProjectVisual({
  project,
  active = false,
  scope = "pv",
  className,
}: {
  project: Pick<Project, "slug" | "category">;
  active?: boolean;
  scope?: string;
  className?: string;
}) {
  const kind = BY_SLUG[project.slug] ?? BY_CATEGORY[project.category];

  const content = (() => {
    switch (kind) {
      case "compiler":
        return <CompilerVisual scope={scope} />;
      case "terminal":
        return <TerminalVisual scope={scope} />;
      case "trajectory":
        return <TrajectoryVisual scope={scope} />;
      case "redaction":
        return <RedactionVisual scope={scope} />;
      case "studio":
        return <StudioVisual scope={scope} />;
      case "neural":
        return <NeuralVisual scope={scope} />;
    }
  })();

  return (
    <span className={cn("project-visual", className)} data-active={active ? "true" : "false"} aria-hidden="true">
      <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" fill="none">
        {content}
      </svg>
    </span>
  );
}

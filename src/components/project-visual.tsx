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
};

const INK = "#f2efe7";
const INK_SOFT = "rgba(242,239,231,0.62)";
const INK_MUTED = "rgba(242,239,231,0.36)";
const LINE = "rgba(242,239,231,0.13)";
const LINE_STRONG = "rgba(242,239,231,0.24)";
const SURFACE = "#111110";
const SURFACE_2 = "#181816";
const ACCENT = "#e28a5c";
const ACCENT_SOFT = "rgba(226,138,92,0.14)";
const ACCENT_LINE = "rgba(226,138,92,0.45)";
const SAGE = "#9cc19a";

function CompilerVisual() {
  const docs = [
    { label: "specification.md", y: 92, active: true },
    { label: "decisions.md", y: 158, active: false },
    { label: "code.md", y: 224, active: false },
  ];
  const stages = ["Lexer", "Parser", "Type checker", "Codegen"];
  return (
    <>
      <text x="44" y="62" className="pv-label">
        SOURCE
      </text>

      {docs.map((doc) => (
        <g key={doc.label}>
          <rect
            x="44"
            y={doc.y}
            width="126"
            height="56"
            rx="6"
            fill={SURFACE}
            stroke={doc.active ? ACCENT_LINE : LINE_STRONG}
          />
          <text x="58" y={doc.y + 21} className="pv-text pv-text-strong">
            {doc.label}
          </text>
          <rect x="58" y={doc.y + 33} width="84" height="4" rx="2" fill={INK_MUTED} />
          <rect x="58" y={doc.y + 43} width="56" height="4" rx="2" fill={LINE_STRONG} />
        </g>
      ))}

      {/* Document merge rail */}
      <path d="M170 120 H190 M170 186 H190 M170 252 H190 M190 120 V252" stroke={LINE_STRONG} fill="none" />
      <path
        d="M190 186 C 202 186 200 102 212 102"
        stroke={LINE_STRONG}
        fill="none"
      />

      {/* Compiler stages */}
      {stages.map((stage, index) => {
        const y = 80 + index * 60;
        const active = index === 3;
        return (
          <g key={stage}>
            <rect
              x="212"
              y={y}
              width="184"
              height="44"
              rx="7"
              fill={active ? ACCENT_SOFT : SURFACE}
              stroke={active ? ACCENT_LINE : LINE_STRONG}
            />
            <text x="228" y={y + 22} className="pv-text pv-text-muted">
              {String(index + 1).padStart(2, "0")}
            </text>
            <text x="258" y={y + 22} className="pv-text pv-text-strong">
              {stage}
            </text>
            {index < stages.length - 1 && (
              <line
                x1="304"
                y1={y + 44}
                x2="304"
                y2={y + 60}
                stroke={LINE_STRONG}
              />
            )}
          </g>
        );
      })}

      {/* Emit path */}
      <path d="M396 282 H416 V 202 H456" stroke={LINE_STRONG} fill="none" />
      <path
        d="M396 282 H416 V 202 H456"
        stroke={ACCENT}
        strokeWidth="1.4"
        fill="none"
        className="pv-flow"
      />
      <circle cx="456" cy="202" r="3" fill={ACCENT} />

      {/* Output */}
      <rect x="456" y="132" width="136" height="140" rx="10" fill={SURFACE} stroke={LINE_STRONG} />
      <text x="474" y="158" className="pv-label">
        OUTPUT
      </text>
      <rect x="474" y="176" width="100" height="44" rx="6" fill={SURFACE_2} stroke={LINE} />
      <rect x="488" y="190" width="8" height="16" rx="2" fill={ACCENT} />
      <rect x="504" y="194" width="40" height="4" rx="2" fill={INK_SOFT} />
      <rect x="504" y="204" width="26" height="4" rx="2" fill={INK_MUTED} />
      <rect x="474" y="236" width="64" height="4" rx="2" fill={INK_MUTED} />
      <rect x="474" y="248" width="42" height="4" rx="2" fill={LINE_STRONG} />
      <circle cx="556" cy="244" r="3" fill={SAGE} />
    </>
  );
}

function TerminalVisual() {
  return (
    <>
      {/* Terminal */}
      <rect x="44" y="76" width="240" height="248" rx="10" fill={SURFACE} stroke={LINE_STRONG} />
      <line x1="44" y1="110" x2="284" y2="110" stroke={LINE} />
      <circle cx="62" cy="93" r="3" fill={ACCENT} />
      <circle cx="76" cy="93" r="3" fill={INK_MUTED} />
      <circle cx="90" cy="93" r="3" fill={INK_MUTED} />
      <text x="164" y="93" textAnchor="middle" className="pv-label">
        VAM
      </text>

      <text x="62" y="140" className="pv-text pv-text-accent">
        $
      </text>
      <text x="78" y="140" className="pv-text pv-text-strong">
        vam
      </text>

      <text x="62" y="174" className="pv-label">
        PACKAGE
      </text>
      <rect x="60" y="188" width="208" height="54" rx="8" fill={SURFACE_2} stroke={LINE_STRONG} />
      <rect x="74" y="206" width="18" height="18" rx="4" fill={ACCENT_SOFT} stroke={ACCENT_LINE} />
      <rect x="80" y="212" width="6" height="6" rx="1.5" fill={ACCENT} />
      <text x="102" y="219" className="pv-text pv-text-strong">
        package.vampkg
      </text>
      <rect x="74" y="230" width="94" height="4" rx="2" fill={INK_MUTED} opacity="0.7" />

      <text x="62" y="276" className="pv-text pv-text-muted">
        declarative · offline-first
      </text>
      <rect x="62" y="294" width="7" height="12" rx="1.5" fill={ACCENT} />

      {/* One core shared by CLI and TUI */}
      <rect x="352" y="78" width="196" height="44" rx="8" fill={SURFACE} stroke={LINE_STRONG} />
      <text x="372" y="100" className="pv-text pv-text-strong">
        CLI
      </text>
      <text x="528" y="100" textAnchor="end" className="pv-text pv-text-muted">
        surface
      </text>

      <rect x="352" y="178" width="196" height="44" rx="8" fill={ACCENT_SOFT} stroke={ACCENT_LINE} />
      <text x="372" y="200" className="pv-text pv-text-strong">
        ONE CORE
      </text>
      <text x="528" y="200" textAnchor="end" className="pv-text pv-text-accent">
        Rust
      </text>

      <rect x="352" y="278" width="196" height="44" rx="8" fill={SURFACE} stroke={LINE_STRONG} />
      <text x="372" y="300" className="pv-text pv-text-strong">
        TUI
      </text>
      <text x="528" y="300" textAnchor="end" className="pv-text pv-text-muted">
        surface
      </text>

      <path d="M450 122 V178 M450 222 V278" stroke={LINE_STRONG} fill="none" />
      <circle cx="450" cy="150" r="2.5" fill={ACCENT} />
      <circle cx="450" cy="250" r="2.5" fill={ACCENT} />

      {/* Binary to core */}
      <path d="M284 200 H352" stroke={LINE_STRONG} fill="none" />
      <path d="M288 200 H348" stroke={ACCENT} strokeWidth="1.4" fill="none" className="pv-flow" />
    </>
  );
}

function TrajectoryVisual() {
  const flight = "M 96 286 C 196 286 238 220 318 174 C 392 132 468 140 544 108";
  return (
    <>
      <text x="46" y="62" className="pv-label">
        FLIGHT TRACK
      </text>
      <text x="594" y="62" textAnchor="end" className="pv-label">
        OPENCV · ARDUINO
      </text>

      {/* Horizon */}
      <line x1="44" y1="318" x2="596" y2="318" stroke={LINE_STRONG} />
      {[44, 112, 180, 248, 316, 384, 452, 520, 596].map((x) => (
        <line key={x} x1={x} y1="314" x2={x} y2="322" stroke={LINE_STRONG} />
      ))}

      {/* Comparison run */}
      <path
        d="M 96 286 C 206 280 284 244 360 232 C 438 220 500 190 544 160"
        fill="none"
        stroke={INK_MUTED}
        strokeWidth="1.2"
        strokeDasharray="3 7"
      />

      {/* Main flight path */}
      <path d={flight} fill="none" stroke={LINE_STRONG} strokeWidth="1.5" />
      <path
        d={flight}
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.7"
        strokeLinecap="round"
        className="pv-flow"
      />

      {/* Launch */}
      <circle cx="96" cy="286" r="10" fill="none" stroke={LINE_STRONG} />
      <circle cx="96" cy="286" r="3.6" fill={ACCENT} />

      {/* Mid-flight samples */}
      <circle cx="222" cy="248" r="2.6" fill={INK} />
      <circle cx="318" cy="174" r="2.6" fill={INK} />
      <circle cx="436" cy="140" r="2.6" fill={INK} />

      {/* Target */}
      <circle cx="544" cy="108" r="18" fill="none" stroke={LINE_STRONG} />
      <circle cx="544" cy="108" r="8" fill="none" stroke={ACCENT} strokeWidth="1.4" />
      <circle cx="544" cy="108" r="2.8" fill={ACCENT} />
      <path d="M544 82 V94 M544 122 V134 M518 108 H530 M558 108 H570" stroke={LINE_STRONG} />

      <text x="96" y="344" textAnchor="middle" className="pv-label">
        LAUNCH
      </text>
      <text x="544" y="344" textAnchor="middle" className="pv-label">
        TARGET
      </text>
    </>
  );
}

function RedactionVisual() {
  const rows = [
    { label: "name", value: "Maya Chen", redacted: true },
    { label: "email", value: "maya@north.io", redacted: true },
    { label: "card", value: "4242 4242 4242 4242", redacted: true },
    { label: "token", value: "sk-live-9f3a…", redacted: true },
    { label: "role", value: "systems engineer", redacted: false },
  ];
  return (
    <>
      {/* Input */}
      <rect x="44" y="76" width="238" height="252" rx="10" fill={SURFACE} stroke={LINE_STRONG} />
      <text x="64" y="106" className="pv-label">
        BEFORE
      </text>
      <line x1="64" y1="122" x2="262" y2="122" stroke={LINE} />

      {rows.map((row, index) => {
        const y = 150 + index * 34;
        return (
          <g key={row.label}>
            <text x="64" y={y} className="pv-text pv-text-muted">
              {row.label}
            </text>
            {row.redacted ? (
              <>
                <rect
                  x="120"
                  y={y - 11}
                  width={row.value.length * 6.1 + 16}
                  height="22"
                  rx="4"
                  fill={ACCENT_SOFT}
                  stroke={ACCENT_LINE}
                />
                <text x="128" y={y} className="pv-text pv-text-strong">
                  {row.value}
                </text>
              </>
            ) : (
              <text x="128" y={y} className="pv-text">
                {row.value}
              </text>
            )}
          </g>
        );
      })}

      {/* Redaction gate */}
      <text x="318" y="178" textAnchor="middle" className="pv-label">
        REDACT
      </text>
      <path d="M294 202 H346" stroke={LINE_STRONG} />
      <path d="M296 202 H344" stroke={ACCENT} strokeWidth="1.5" className="pv-flow" />
      <path d="M338 195 L347 202 L338 209" fill="none" stroke={ACCENT} strokeWidth="1.5" />

      {/* Sanitized output */}
      <rect x="358" y="76" width="238" height="252" rx="10" fill={SURFACE} stroke={LINE_STRONG} />
      <text x="378" y="106" className="pv-label">
        AFTER
      </text>
      <line x1="378" y1="122" x2="576" y2="122" stroke={LINE} />

      {rows.map((row, index) => {
        const y = 150 + index * 34;
        return (
          <g key={row.label}>
            <text x="378" y={y} className="pv-text pv-text-muted">
              {row.label}
            </text>
            {row.redacted ? (
              <>
                <rect x="434" y={y - 11} width="114" height="22" rx="4" fill={SURFACE_2} stroke={LINE} />
                <text x="446" y={y} className="pv-text pv-text-muted">
                  [REDACTED]
                </text>
              </>
            ) : (
              <text x="442" y={y} className="pv-text">
                {row.value}
              </text>
            )}
          </g>
        );
      })}
    </>
  );
}

function StudioVisual() {
  const tree = [
    { y: 140, indent: 0, w: 38, active: false },
    { y: 162, indent: 1, w: 48, active: false },
    { y: 184, indent: 2, w: 60, active: true },
    { y: 206, indent: 2, w: 44, active: false },
    { y: 228, indent: 1, w: 50, active: false },
    { y: 250, indent: 2, w: 36, active: false },
  ];
  const editorLines = [
    { x: 204, w: 66, c: INK_MUTED },
    { x: 216, w: 108, c: INK_SOFT },
    { x: 228, w: 74, c: INK_MUTED },
    { x: 228, w: 120, c: ACCENT, active: true },
    { x: 240, w: 82, c: INK_MUTED },
    { x: 228, w: 96, c: INK_SOFT },
    { x: 216, w: 58, c: INK_MUTED },
  ];
  return (
    <>
      <rect x="44" y="64" width="552" height="280" rx="12" fill={SURFACE} stroke={LINE_STRONG} />
      <line x1="44" y1="100" x2="596" y2="100" stroke={LINE} />
      <circle cx="64" cy="82" r="3" fill={ACCENT} />
      <circle cx="78" cy="82" r="3" fill={INK_MUTED} />
      <circle cx="92" cy="82" r="3" fill={INK_MUTED} />
      <text x="320" y="82" textAnchor="middle" className="pv-text pv-text-strong">
        Leed Studio
      </text>
      <text x="578" y="82" textAnchor="end" className="pv-label">
        V1.0.0
      </text>

      {/* Column dividers */}
      <line x1="172" y1="100" x2="172" y2="344" stroke={LINE} />
      <line x1="424" y1="100" x2="424" y2="344" stroke={LINE} />

      {/* File tree */}
      <text x="58" y="118" className="pv-label">
        FILES
      </text>
      {tree.map((row) => (
        <g key={row.y}>
          {row.active && (
            <rect x="52" y={row.y - 10} width="110" height="20" rx="4" fill={ACCENT_SOFT} />
          )}
          <rect
            x={60 + row.indent * 10}
            y={row.y - 3}
            width="5"
            height="5"
            rx="1.5"
            fill={row.active ? ACCENT : INK_MUTED}
          />
          <rect
            x={72 + row.indent * 10}
            y={row.y - 2}
            width={row.w}
            height="4.5"
            rx="2"
            fill={row.active ? ACCENT : INK_MUTED}
            opacity={row.active ? 0.95 : 0.7}
          />
        </g>
      ))}

      {/* Editor */}
      <text x="190" y="118" className="pv-label">
        EDITOR
      </text>
      {editorLines.map((line, index) => {
        const y = 144 + index * 20;
        return (
          <g key={y}>
            {line.active && (
              <rect x="182" y={y - 9} width="232" height="18" rx="3" fill="rgba(242,239,231,0.035)" />
            )}
            <rect x="190" y={y - 1} width="6" height="3" rx="1.5" fill={LINE_STRONG} />
            <rect x={line.x} y={y - 2.3} width={line.w} height="4.6" rx="2" fill={line.c} />
            {line.active && (
              <rect x={line.x + line.w + 6} y={y - 6} width="2" height="12" rx="1" fill={ACCENT} />
            )}
          </g>
        );
      })}

      {/* Command bar */}
      <rect x="188" y="302" width="220" height="28" rx="6" fill={SURFACE_2} stroke={LINE_STRONG} />
      <path d="M200 311 L206 316 L200 321" fill="none" stroke={ACCENT} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="214" y="314" width="108" height="4" rx="2" fill={INK_SOFT} />
      <rect x="330" y="309" width="2" height="14" rx="1" fill={ACCENT} />

      {/* Side chat */}
      <text x="440" y="118" className="pv-label">
        AGENT
      </text>
      <rect x="440" y="132" width="140" height="42" rx="8" fill={SURFACE_2} stroke={LINE} />
      <rect x="452" y="146" width="90" height="4" rx="2" fill={INK_MUTED} />
      <rect x="452" y="157" width="64" height="4" rx="2" fill={LINE_STRONG} />

      <rect x="440" y="184" width="140" height="62" rx="8" fill={ACCENT_SOFT} stroke={ACCENT_LINE} />
      <circle cx="453" cy="200" r="3" fill={ACCENT} />
      <rect x="463" y="197.7" width="66" height="4.6" rx="2" fill={ACCENT} />
      <rect x="452" y="214" width="106" height="4" rx="2" fill={INK_SOFT} opacity="0.7" />
      <rect x="452" y="225" width="78" height="4" rx="2" fill={INK_MUTED} opacity="0.7" />

      {["effort", "model", "mode"].map((label, index) => {
        const x = 440 + index * 50;
        return (
          <g key={label}>
            <rect x={x} y="298" width="46" height="24" rx="6" fill="none" stroke={LINE} />
            <text x={x + 23} y="310" textAnchor="middle" className="pv-label-sm">
              {label}
            </text>
          </g>
        );
      })}

      <path
        d="M408 316 C 430 316 428 215 440 215"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.3"
        className="pv-flow"
      />
    </>
  );
}

function NeuralVisual() {
  const layers = [
    { x: 98, ys: [120, 182, 244, 300] },
    { x: 230, ys: [96, 150, 204, 258, 302] },
    { x: 362, ys: [112, 180, 248, 304] },
    { x: 494, ys: [142, 210, 278] },
  ];

  const edges: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
  layers.forEach((layer, li) => {
    const next = layers[li + 1];
    if (!next) return;
    layer.ys.forEach((y, yi) => {
      next.ys.forEach((ny, ni) => {
        if ((yi + ni + li) % 2 === 0) {
          edges.push({ x1: layer.x, y1: y, x2: next.x, y2: ny });
        }
      });
    });
  });

  const activePath = "M 98 182 L 230 204 L 362 180 L 494 210";
  const activeNodes = [
    { x: 98, y: 182 },
    { x: 230, y: 204 },
    { x: 362, y: 180 },
    { x: 494, y: 210 },
  ];

  return (
    <>
      <text x="44" y="62" className="pv-label">
        SPARSE SPIKING GRAPH
      </text>
      <text x="596" y="62" textAnchor="end" className="pv-label">
        RUST · STD ONLY
      </text>

      {edges.map((edge, index) => (
        <line
          key={index}
          x1={edge.x1}
          y1={edge.y1}
          x2={edge.x2}
          y2={edge.y2}
          stroke={LINE_STRONG}
          strokeWidth="1"
        />
      ))}

      <path d={activePath} fill="none" stroke={ACCENT_LINE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d={activePath}
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pv-flow"
      />

      {layers.map((layer, li) =>
        layer.ys.map((y, yi) => {
          const active = activeNodes.some((node) => node.x === layer.x && node.y === y);
          return (
            <g key={`${li}-${yi}`}>
              {active && <circle cx={layer.x} cy={y} r="11" fill="none" stroke={ACCENT_LINE} />}
              <circle
                cx={layer.x}
                cy={y}
                r={active ? 5.2 : 4.2}
                fill={active ? ACCENT : SURFACE_2}
                stroke={active ? ACCENT : LINE_STRONG}
                strokeWidth="1.2"
              />
            </g>
          );
        }),
      )}

      {/* Measured result */}
      <line x1="44" y1="332" x2="596" y2="332" stroke={LINE} />
      <text x="44" y="352" className="pv-label">
        16-WORD RECALL · 67 TESTS
      </text>
      <text x="596" y="352" textAnchor="end" className="pv-text pv-text-strong">
        0.98 ± 0.01 / 0.99 ceiling
      </text>
      <rect x="44" y="366" width="552" height="4" rx="2" fill={LINE_STRONG} />
      <rect x="44" y="366" width="541" height="4" rx="2" fill={ACCENT} />
      <line x1="590.5" y1="359" x2="590.5" y2="377" stroke={INK_SOFT} strokeWidth="1" />
    </>
  );
}

export function ProjectVisual({
  project,
  scope = "pv",
  className,
}: {
  project: Pick<Project, "slug" | "category">;
  scope?: string;
  className?: string;
}) {
  const kind = BY_SLUG[project.slug] ?? BY_CATEGORY[project.category];

  const content = (() => {
    switch (kind) {
      case "compiler":
        return <CompilerVisual />;
      case "terminal":
        return <TerminalVisual />;
      case "trajectory":
        return <TrajectoryVisual />;
      case "redaction":
        return <RedactionVisual />;
      case "studio":
        return <StudioVisual />;
      case "neural":
        return <NeuralVisual />;
    }
  })();

  return (
    <span
      className={cn("project-visual", className)}
      data-visual={scope}
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" fill="none">
        {content}
      </svg>
    </span>
  );
}

/** Small looping drawings, one per discipline. They use the colours of the card they sit on. */

const base = { viewBox: "0 0 320 200", preserveAspectRatio: "xMinYMin meet", fill: "none", stroke: "currentColor", strokeWidth: 2.5, "aria-hidden": true, className: "h-full w-full" } as const;

/** Tasks that move across a board. */
function Board() {
  return (
    <svg {...base}>
      {[20, 118, 216].map((x) => (
        <rect key={x} x={x} y="14" width="84" height="172" rx="12" strokeOpacity=".35" />
      ))}
      <rect x="30" y="80" width="64" height="40" rx="7" fill="currentColor" fillOpacity=".16" />
      <rect x="128" y="80" width="64" height="40" rx="7" fill="currentColor" fillOpacity=".16" />
      <rect x="30" y="28" width="64" height="40" rx="7" fill="currentColor" className="ill-task" />
    </svg>
  );
}

/** A graph in which one node is attacked, then cut off. */
function Graph() {
  return (
    <svg {...base}>
      <g className="flowing">
        <path d="M50 100 160 100M160 100 262 40M160 100 262 100" />
      </g>
      <path d="M160 100 262 160" className="ill-cut" />
      <circle cx="50" cy="100" r="17" fill="currentColor" />
      <circle cx="160" cy="100" r="25" fill="var(--project)" />
      <path d="m149 100 8 8 15-16" />
      <circle cx="262" cy="40" r="14" fill="var(--project)" />
      <circle cx="262" cy="100" r="14" fill="var(--project)" />
      <circle cx="262" cy="160" r="14" fill="currentColor" className="ill-alert" />
    </svg>
  );
}

/** A passage that is read and marked line by line. */
function Reading() {
  return (
    <svg {...base} stroke="none">
      <rect x="40" y="10" width="240" height="180" rx="14" fill="#fff" />
      {[38, 66, 94, 122, 150].map((y, i) => (
        <g key={y}>
          {(i === 1 || i === 3) && <rect x="58" y={y - 6} width="204" height="22" rx="4" fill="var(--project)" className="ill-mark" style={{ animationDelay: `${i * 0.5}s` }} />}
          <rect x="64" y={y} width={[180, 192, 150, 184, 110][i]} height="9" rx="4.5" fill="#050505" fillOpacity={i === 1 || i === 3 ? 0.9 : 0.22} />
        </g>
      ))}
    </svg>
  );
}

/** One balancer in front of three servers. */
function Servers() {
  return (
    <svg {...base}>
      <path d="M44 100H110M150 100C190 100 190 40 226 40M150 100H226M150 100C190 100 190 160 226 160" className="flowing" />
      <circle cx="34" cy="100" r="12" fill="currentColor" />
      <rect x="106" y="76" width="46" height="48" rx="10" fill="currentColor" />
      {[40, 100, 160].map((y, i) => (
        <g key={y}>
          <rect x="226" y={y - 20} width="74" height="40" rx="9" fill="var(--project)" />
          <circle cx="242" cy={y} r="4.5" fill="currentColor" stroke="none" className="ill-blink" style={{ animationDelay: `${i * 0.4}s` }} />
          <path d={`M258 ${y}h28`} />
        </g>
      ))}
    </svg>
  );
}

export const ILLUSTRATIONS = [Board, Graph, Reading, Servers];

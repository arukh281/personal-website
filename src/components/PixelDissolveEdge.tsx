const DISSOLVE_COLS = 76;
const DISSOLVE_ROWS = 5;

const TOP_ROW_PROBS = [0.84, 0.62, 0.36, 0.14, 0.04] as const;
const BOTTOM_ROW_PROBS = [0.05, 0.16, 0.36, 0.64, 0.88] as const;

function buildMasks(edge: "top" | "bottom"): { x: number; y: number }[] {
  const probs = edge === "top" ? TOP_ROW_PROBS : BOTTOM_ROW_PROBS;
  const seedShift = edge === "top" ? 0 : 19;
  const masks: { x: number; y: number }[] = [];

  for (let y = 0; y < DISSOLVE_ROWS; y++) {
    for (let x = 0; x < DISSOLVE_COLS; x++) {
      const hash = (((x + seedShift) * 73 + y * 139 + x * y * 17) % 100) / 100;
      if (hash < probs[y]) {
        masks.push({ x, y });
      }
    }
  }

  return masks;
}

const TOP_MASKS = buildMasks("top");
const BOTTOM_MASKS = buildMasks("bottom");

/** Renders a stepped square pixel dissolve band linking artwork and page background. */
export default function PixelDissolveEdge({
  edge,
  className,
}: {
  edge: "top" | "bottom";
  className: string;
}) {
  const masks = edge === "top" ? TOP_MASKS : BOTTOM_MASKS;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${DISSOLVE_COLS} ${DISSOLVE_ROWS}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {masks.map((b) => (
        <rect
          key={`${b.x}-${b.y}`}
          x={b.x}
          y={b.y}
          width="1.02"
          height="1.02"
          className="evo-dissolve-cell"
        />
      ))}
    </svg>
  );
}

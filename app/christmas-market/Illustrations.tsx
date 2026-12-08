/*
  Hand-drawn SVG sketches for the gift tags and the material baubles. They are stylised, not
  renders of the real pieces: those are shown in 3D by NecklaceViewer.
*/

type Material = {
  id: string;
  name: string;
  stops: readonly string[];
  /* for a material that is not polished metal: dulls the shine and draws a detail of its own */
  look?: "leather" | "wood";
};

/*
  The materials on offer, named and ordered as the poll lists them. Add, rename or remove one
  here and the page follows: the baubles, the sentence above them and the examples in the how-to.
*/
export const materials: readonly Material[] = [
  { id: "iridescent", name: "Iridescent", stops: ["#a8ecff", "#d6bcff", "#ffc0e3", "#fff0b3", "#b8ffd6", "#a8d4ff"] },
  { id: "silver", name: "Silver", stops: ["#fbfbfd", "#c7c9d3", "#f4f4f8", "#9ea2b0", "#dcdde5"] },
  { id: "black", name: "Black metallic", stops: ["#6b6570", "#1d1a21", "#57525d", "#0f0d12", "#3b3641"] },
  { id: "leather", name: "Leather", stops: ["#b57a58", "#8a4f35", "#a6694a", "#6f3b27", "#935840"], look: "leather" },
  { id: "copper", name: "Copper", stops: ["#ffdcc6", "#dc8a5b", "#ffe3d1", "#b3623a", "#eda67f"] },
  { id: "wood", name: "Wood", stops: ["#ecc694", "#c99a62", "#e0b47c", "#ad7c48", "#d2a56c"], look: "wood" },
];

/* gradients the sketches use for themselves, whatever the materials above are */
const sketchTones: readonly Material[] = [
  { id: "cap", name: "Bauble cap", stops: ["#fff4c9", "#dcae45", "#fff1bf", "#b17f22", "#eac564"] },
  { id: "ink", name: "Tag engraving", stops: ["#ffe6de", "#e3a091", "#ffe9e2", "#c07a6f", "#efb9aa"] },
];

const fill = (id: string) => `url(#cm-${id})`;
const INK = fill("ink");
const RIM = "rgba(58, 22, 50, 0.34)";
const HEART =
  "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z";

/* Shared definitions. Render once per page; every sketch below points at these. */
export function MaterialDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {[...materials, ...sketchTones].map(({ id, stops }) => (
          <linearGradient id={`cm-${id}`} key={id} x1="0" y1="0" x2="1" y2="1">
            {stops.map((color, index) => (
              <stop key={index} offset={index / (stops.length - 1)} stopColor={color} />
            ))}
          </linearGradient>
        ))}
        {/* the round of a bauble, to keep what is drawn on one inside it */}
        <clipPath id="cm-ball">
          <circle cx="50" cy="68" r="45" />
        </clipPath>
      </defs>
    </svg>
  );
}

function Heart({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <path
      d={HEART}
      transform={`translate(${x} ${y}) scale(${size / 24})`}
      fill={INK}
      stroke={RIM}
      strokeWidth={24 / size}
      strokeLinejoin="round"
    />
  );
}

function Engraving({
  x,
  y,
  size,
  anchor = "middle",
  children,
}: {
  x: number;
  y: number;
  size: number;
  anchor?: "start" | "middle" | "end";
  children: string;
}) {
  return (
    <g
      fontSize={size}
      fontStyle="italic"
      fontWeight="600"
      textAnchor={anchor}
      style={{ fontFamily: "var(--display)" }}
    >
      <text x={x} y={y} fill="none" stroke={RIM} strokeWidth={size * 0.045} strokeLinejoin="round">
        {children}
      </text>
      <text x={x} y={y} fill={INK}>
        {children}
      </text>
    </g>
  );
}

export function TagSketch({ kind }: { kind: "text" | "symbol" | "both" }) {
  return (
    <svg viewBox="0 0 200 80" aria-hidden="true">
      {kind === "text" && (
        <Engraving x={100} y={56} size={50}>
          Raya
        </Engraving>
      )}
      {kind === "symbol" && <Heart x={77} y={17} size={46} />}
      {kind === "both" && (
        <>
          <Engraving x={124} y={56} size={50} anchor="end">
            Raya
          </Engraving>
          <Heart x={134} y={26} size={32} />
        </>
      )}
    </svg>
  );
}

export function Bauble({ material }: { material: Material }) {
  return (
    <svg viewBox="0 0 100 116" aria-hidden="true">
      <circle cx="50" cy="8" r="5" fill="none" stroke="#b9892f" strokeWidth="2" />
      <rect x="40" y="12" width="20" height="12" rx="3" fill={fill("cap")} stroke={RIM} />
      <circle cx="50" cy="68" r="45" fill={fill(material.id)} stroke={RIM} strokeWidth="1.5" />
      {material.look === "leather" && (
        /* a row of stitches just inside the edge */
        <circle
          cx="50"
          cy="68"
          r="37.5"
          fill="none"
          stroke="#f6e0c8"
          strokeWidth="1.7"
          strokeDasharray="5 4.2"
          strokeLinecap="round"
          opacity="0.85"
        />
      )}
      {material.look === "wood" && (
        /* the grain, with one knot in it */
        <g clipPath="url(#cm-ball)" fill="none" stroke="#7d4f25" strokeWidth="1.5" strokeLinecap="round" opacity="0.5">
          <path d="M0 40 C24 32 44 46 100 34" />
          <path d="M0 54 C26 46 40 58 58 56 C72 54 84 50 100 48" />
          <path d="M0 68 C22 62 38 70 50 70 C54 66 66 64 72 69 C66 75 55 75 50 70" />
          <path d="M72 69 C82 66 90 64 100 62" />
          <path d="M0 83 C24 76 44 88 62 84 C78 80 88 78 100 76" />
          <path d="M0 98 C26 90 50 102 100 90" />
        </g>
      )}
      <ellipse
        cx="34"
        cy="48"
        rx="12"
        ry="6.5"
        transform="rotate(-38 34 48)"
        fill="#fff"
        fillOpacity={material.look ? 0.26 : 0.7}
      />
    </svg>
  );
}

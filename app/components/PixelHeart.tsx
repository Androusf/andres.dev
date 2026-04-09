// Minecraft-style pixel heart — 9×9
// 0=transparent  1=black(border)  2=red(fill)  3=dark-red(shadow)  4=white(highlight)
const HEART_SHAPE = [
  [0,0,1,1,0,1,1,0,0],
  [0,1,2,2,1,2,2,1,0],
  [1,2,4,4,2,2,2,3,1],
  [1,2,4,2,2,2,3,3,1],
  [1,2,2,2,2,3,3,3,1],
  [0,1,2,2,3,3,3,1,0],
  [0,0,1,2,3,3,1,0,0],
  [0,0,0,1,3,1,0,0,0],
  [0,0,0,0,1,0,0,0,0],
];

const FILLED: Record<number, string> = {
  1: "#000000",
  2: "#ff2020",
  3: "#6b0000",
  4: "#ffffff",
};

const EMPTY: Record<number, string> = {
  1: "#000000",
  2: "#2e1010",
  3: "#1a0808",
  4: "#2e1010",
};

const S = 3;

export default function PixelHeart({ filled }: { filled: boolean }) {
  const colors = filled ? FILLED : EMPTY;
  return (
    <svg
      width={9 * S}
      height={9 * S}
      viewBox={`0 0 ${9 * S} ${9 * S}`}
      style={{ imageRendering: "pixelated", display: "block", flexShrink: 0 }}
    >
      {HEART_SHAPE.map((row, r) =>
        row.map((px, c) =>
          px !== 0 ? (
            <rect
              key={`${r}-${c}`}
              x={c * S} y={r * S}
              width={S} height={S}
              fill={colors[px]}
            />
          ) : null
        )
      )}
    </svg>
  );
}

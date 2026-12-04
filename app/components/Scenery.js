const run = (x, y, w, h = 1) => `M${x} ${y}h${w}v${h}h-${w}z`;

export function Hills({ color, base = 20, amp = 6, seed = 1, width = 320, height = 40, className }) {
  let d = "";
  for (let x = 0; x < width; x += 1) {
    const wave = Math.sin(x / 26 + seed) * amp + Math.sin(x / 11 + seed * 2) * (amp / 3);
    const top = Math.max(0, Math.min(height - 1, Math.round(base - wave)));
    d += run(x, top, 1, height - top);
  }
  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <path fill={color} d={d} />
    </svg>
  );
}

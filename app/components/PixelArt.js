export default function PixelArt({ sprite, scale = 4, className, style }) {
  const { rows, palette } = sprite;
  const height = rows.length;
  const width = Math.max(...rows.map((r) => r.length));
  const paths = {};

  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let run = 1;
      while (row[x + run] === ch) run += 1;
      if (palette[ch]) (paths[ch] ??= []).push(`M${x} ${y}h${run}v1h-${run}z`);
      x += run;
    }
  });

  return (
    <svg
      className={className}
      style={style}
      width={width * scale}
      height={height * scale}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {Object.entries(paths).map(([ch, d]) => (
        <path key={ch} fill={palette[ch]} d={d.join("")} />
      ))}
    </svg>
  );
}

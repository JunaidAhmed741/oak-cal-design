/** Procedural topographic contour lines (deterministic, no random shapes). */
export function contourPaths(cx: number, cy: number, count: number, step: number, seed = 0, wobble = 1) {
  const paths: string[] = [];
  for (let k = 1; k <= count; k++) {
    const pts: string[] = [];
    const base = k * step;
    const N = 120;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r =
        base *
        (1 +
          wobble * 0.14 * Math.sin(2 * a + seed + k * 0.22) +
          wobble * 0.08 * Math.sin(3 * a - seed * 1.7 + k * 0.4) +
          wobble * 0.04 * Math.sin(5 * a + seed * 0.6 - k * 0.3));
      const x = cx + Math.cos(a) * r * 1.25;
      const y = cy + Math.sin(a) * r * 0.82;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    paths.push(pts.join(" ") + "Z");
  }
  return paths;
}

export function Contours({
  className,
  seed = 0,
  count = 16,
  step = 46,
  cx = 600,
  cy = 400,
  strokeWidth = 1,
}: {
  className?: string;
  seed?: number;
  count?: number;
  step?: number;
  cx?: number;
  cy?: number;
  strokeWidth?: number;
}) {
  const paths = contourPaths(cx, cy, count, step, seed);
  return (
    <svg
      className={className}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      {paths.map((d, i) => (
        <path key={i} d={d} vectorEffect="non-scaling-stroke" opacity={i % 5 === 0 ? 1 : 0.55} />
      ))}
    </svg>
  );
}

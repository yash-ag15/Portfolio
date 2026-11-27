import type { CoverPattern } from "@/data/site";

const W = 400;
const H = 300;

/** Deterministic black-and-white cover art, so projects look finished without screenshots. */
export function Cover({ pattern, label }: { pattern: CoverPattern; label: string }) {
  return (
    <svg className="cover" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Cover art for ${label}`}>
      <rect width={W} height={H} fill="var(--ink)" />
      <g fill="var(--paper)" stroke="var(--paper)">
        {pattern === "halftone" && <Halftone />}
        {pattern === "rings" && <Rings />}
        {pattern === "waves" && <Waves />}
        {pattern === "blocks" && <Blocks />}
      </g>
    </svg>
  );
}

function Halftone() {
  const dots = [];
  const step = 14;
  for (let y = step / 2; y < H; y += step) {
    for (let x = step / 2; x < W; x += step) {
      const d = Math.hypot(x - W * 0.68, y - H * 0.42) / 230;
      const r = Math.max(0, (1 - d) * 6.4);
      if (r > 0.4) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={r.toFixed(2)} stroke="none" />);
    }
  }
  return <>{dots}</>;
}

function Rings() {
  const rings = [];
  for (let i = 0; i < 22; i++) {
    const r = 8 + i * 11;
    rings.push(<circle key={i} cx={W * 0.36 + i * 3.2} cy={H * 0.55 - i * 1.4} r={r} fill="none" strokeWidth={1.2} />);
  }
  return <>{rings}</>;
}

function Waves() {
  const lines = [];
  for (let i = 0; i < 26; i++) {
    const y0 = 18 + i * 10.5;
    let d = `M0 ${y0}`;
    for (let x = 0; x <= W; x += 8) {
      const amp = Math.exp(-Math.pow((x - W * 0.55) / 90, 2)) * 22 * Math.sin((i / 26) * Math.PI);
      d += ` L${x} ${(y0 - amp * Math.abs(Math.sin(x * 0.03 + i * 0.25))).toFixed(1)}`;
    }
    lines.push(<path key={i} d={d} fill="none" strokeWidth={1.2} />);
  }
  return <>{lines}</>;
}

function Blocks() {
  const cells = [];
  const s = 25;
  for (let y = 0; y < H; y += s) {
    for (let x = 0; x < W; x += s) {
      const t = (x / W) * 0.7 + (y / H) * 0.5;
      const size = Math.max(0, Math.min(1, (t - 0.25) * 1.6)) * s;
      if (size < 1) continue;
      cells.push(
        <rect
          key={`${x}-${y}`}
          x={x + (s - size) / 2}
          y={y + (s - size) / 2}
          width={size}
          height={size}
          stroke="none"
          transform={`rotate(${(t * 90).toFixed(1)} ${x + s / 2} ${y + s / 2})`}
        />,
      );
    }
  }
  return <>{cells}</>;
}

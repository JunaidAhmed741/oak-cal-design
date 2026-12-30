import { contourPaths } from "./Contours";

/* ---------------- Line icons (24px grid, custom drawn) ---------------- */

type IconProps = { className?: string };
const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconStrategy({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="9" strokeDasharray="2 4" />
      <path d="M24 3v8M24 37v8M3 24h8M37 24h8" />
      <path d="M29 19l-3 9-9 3 3-9z" fill="currentColor" fillOpacity=".15" />
    </svg>
  );
}
export function IconMapping({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M24 5c-6 0-10 4.4-10 9.7C14 22 24 32 24 32s10-10 10-17.3C34 9.4 30 5 24 5z" />
      <circle cx="24" cy="14.5" r="3.5" />
      <path d="M9 36c4-3 10-4.5 15-4.5S35 33 39 36" />
      <path d="M5 41c5-3.5 12-5 19-5s14 1.500 19 5" />
    </svg>
  );
}
export function IconExecution({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M6 42h36" />
      <rect x="9" y="30" width="7" height="12" rx="1.5" />
      <rect x="20.500" y="23" width="7" height="19" rx="1.5" />
      <rect x="32" y="15" width="7" height="27" rx="1.5" />
      <path d="M8 20l9-7 7 4 14-11" />
      <path d="M31 6h7v7" />
    </svg>
  );
}
export function IconAlignment({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <circle cx="24" cy="24" r="5" />
      <circle cx="8" cy="10" r="3.500" />
      <circle cx="8" cy="38" r="3.500" />
      <circle cx="40" cy="10" r="3.500" />
      <circle cx="40" cy="38" r="3.500" />
      <path d="M11 12l9 8M11 36l9-8M37 12l-9 8M37 36l-9-8" />
    </svg>
  );
}
export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}
export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

/* ---------------- Process illustrations (400 x 300) ---------------- */

function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

export function StepTerrain({ active }: { active: boolean }) {
  const rings = contourPaths(250, 160, 7, 20, 1.3, 1.2);
  return (
    <svg viewBox="0 0 400 300" className={`w-full h-full ${active ? "in" : ""}`} fill="none" stroke="currentColor" aria-hidden>
      <defs>
        <clipPath id="gridClip">
          <rect x="30" y="30" width="340" height="240" rx="6" />
        </clipPath>
        <linearGradient id="scanGrad" x1="0" x2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <rect x="30" y="30" width="340" height="240" rx="6" strokeOpacity=".5" />
      <g clipPath="url(#gridClip)">
        {Array.from({ length: 7 }, (_, i) => (
          <path key={"v" + i} d={`M${30 + (i + 1) * 42.5} 30V270`} strokeOpacity=".18" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <path key={"h" + i} d={`M30 ${30 + (i + 1) * 40}H370`} strokeOpacity=".18" />
        ))}
        {rings.map((d, i) => (
          <path key={i} d={d} strokeOpacity={0.55 - i * 0.04} className="draw" pathLength={1} style={{ transitionDelay: `${i * 120}ms` }} />
        ))}
        <g className="scan-x">
          <rect x="30" y="30" width="46" height="240" fill="url(#scanGrad)" stroke="none" />
          <path d="M76 30V270" strokeWidth="1.600" />
        </g>
      </g>
      {/* whitespace cell */}
      <g className="fade-in-el" style={{ transitionDelay: "900ms" }}>
        <rect x="244.500" y="110" width="42.500" height="40" fill="currentColor" fillOpacity=".92" stroke="none" />
        <rect x="244.500" y="110" width="42.500" height="40" className="ping" strokeWidth="1.500" />
        <path d="M287 110l30-30h46" strokeWidth="1.400" />
        <text x="318" y="73" fontSize="11" fontWeight="700" letterSpacing="1.500" fill="currentColor" stroke="none">
          WHITESPACE
        </text>
      </g>
    </svg>
  );
}

export function StepPlan({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 400 300" className={`w-full h-full ${active ? "in" : ""}`} fill="none" stroke="currentColor" aria-hidden>
      <path d="M30 262H370" strokeOpacity=".4" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${30 + i * 56.6} 262v6`} strokeOpacity=".4" />
      ))}
      <path d="M40 222C110 222 112 140 190 140S292 70 360 62" strokeWidth="2.600" strokeLinecap="round" className="draw" pathLength={1} />
      <path d="M40 222C110 222 112 140 190 140S292 70 360 62" strokeOpacity=".35" className="drift" />
      {[
        { x: 40, y: 222, n: "01" },
        { x: 190, y: 140, n: "02" },
        { x: 360, y: 62, n: "03" },
      ].map((p, i) => (
        <g key={i} className="fade-in-el" style={{ transitionDelay: `${500 + i * 450}ms` }}>
          <circle cx={p.x} cy={p.y} r="17" fill="currentColor" stroke="none" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" className="fill-white/95" stroke="none" style={{ fill: "var(--panel-bg)" }}>
            {p.n}
          </text>
        </g>
      ))}
      {/* priority bars */}
      {[
        { y: 40, w: 150 },
        { y: 60, w: 110 },
        { y: 80, w: 70 },
      ].map((b, i) => (
        <g key={i} className="fade-in-el" style={{ transitionDelay: `${300 + i * 200}ms` }}>
          <rect x="40" y={b.y} width={b.w} height="8" rx="4" fill="currentColor" stroke="none" fillOpacity={0.9 - i * 0.25} />
        </g>
      ))}
    </svg>
  );
}

export function StepExecute({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 400 300" className={`w-full h-full ${active ? "in" : ""}`} fill="none" stroke="currentColor" aria-hidden>
      <circle cx="200" cy="150" r="118" strokeOpacity=".3" strokeDasharray="2 7" className="spin-slow" />
      <circle cx="200" cy="150" r="70" strokeOpacity=".3" className="spin-rev" strokeDasharray="30 12" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={arc(200, 150, 94, i * 90 + 8, i * 90 + 82)}
          strokeWidth="16"
          strokeLinecap="round"
          className="draw"
          pathLength={1}
          strokeOpacity={1 - i * 0.2}
          style={{ transitionDelay: `${i * 280}ms` }}
        />
      ))}
      <g className="fade-in-el" style={{ transitionDelay: "1200ms" }}>
        <circle cx="200" cy="150" r="30" fill="currentColor" stroke="none" />
        <path d="M187 150l9 9 18-19" strokeWidth="4" style={{ stroke: "var(--panel-bg)" }} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {["SPRINT", "TEST", "ALIGN", "SHIP"].map((t, i) => {
        const a = ((i * 90 + 45) * Math.PI) / 180;
        return (
          <text
            key={t}
            x={200 + Math.cos(a) * 140}
            y={154 + Math.sin(a) * 140}
            textAnchor={Math.cos(a) > 0 ? "start" : "end"}
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.500"
            fill="currentColor"
            stroke="none"
            opacity=".75"
          >
            {t}
          </text>
        );
      })}
    </svg>
  );
}

export function StepScale({ active }: { active: boolean }) {
  const bars = [38, 56, 74, 98, 128, 168, 214];
  return (
    <svg viewBox="0 0 400 300" className={`w-full h-full ${active ? "in" : ""}`} fill="none" stroke="currentColor" aria-hidden>
      <path d="M30 262H370" strokeOpacity=".5" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M30 ${62 + i * 50}H370`} strokeOpacity=".15" strokeDasharray="3 6" />
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={46 + i * 46}
          y={262 - h}
          width="30"
          height={h}
          rx="4"
          fill="currentColor"
          stroke="none"
          fillOpacity={i === bars.length - 1 ? 1 : 0.28 + i * 0.07}
          className="grow-bar"
          style={{ transitionDelay: `${i * 110}ms` }}
        />
      ))}
      <path d="M61 210L107 190 153 164 199 128 245 98 291 64 337 28" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" className="draw" pathLength={1} style={{ transitionDelay: "700ms" }} />
      <g className="fade-in-el" style={{ transitionDelay: "1700ms" }}>
        <circle cx="337" cy="28" r="6" fill="currentColor" stroke="none" />
        <circle cx="337" cy="28" r="6" className="ping" />
      </g>
    </svg>
  );
}

/* ---------------- Outcome illustrations (320 x 180) ---------------- */

export function OutRevenue({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 180" className={`w-full ${active ? "in" : ""}`} fill="none" stroke="currentColor" aria-hidden>
      <path d="M10 170H310" strokeOpacity=".4" />
      <path d="M10 160C70 158 110 150 160 110S250 30 310 14V170H10Z" fill="currentColor" fillOpacity=".12" stroke="none" className="fade-in-el" />
      <path d="M10 160C70 158 110 150 160 110S250 30 310 14" strokeWidth="3" strokeLinecap="round" className="draw" pathLength={1} />
      <circle cx="310" cy="14" r="6" fill="currentColor" stroke="none" className="fade-in-el" style={{ transitionDelay: "1.6s" }} />
    </svg>
  );
}
export function OutValuation({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 180" className={`w-full ${active ? "in" : ""}`} fill="none" stroke="currentColor" aria-hidden>
      <path d="M10 170H310" strokeOpacity=".4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={24 + i * 58} y={170 - (30 + i * 28)} width="42" height={30 + i * 28} rx="3" fill="currentColor" stroke="none" fillOpacity={0.2 + i * 0.2} className="grow-bar" style={{ transitionDelay: `${i * 120}ms` }} />
      ))}
      <path d="M24 100L82 84 140 66 198 44 256 20" strokeOpacity="0" />
      <path d="M232 36l30-20h28" strokeWidth="1.500" className="draw" pathLength={1} style={{ transitionDelay: "900ms" }} />
    </svg>
  );
}
export function OutLeadership({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 180" className={`w-full ${active ? "in" : ""}`} fill="none" stroke="currentColor" aria-hidden>
      {[28, 52, 76].map((r, i) => (
        <circle key={r} cx="130" cy="94" r={r} strokeOpacity={0.9 - i * 0.25} strokeWidth={i === 0 ? 2.5 : 1.5} className="draw" pathLength={1} style={{ transitionDelay: `${i * 220}ms` }} />
      ))}
      <circle cx="130" cy="94" r="9" fill="currentColor" stroke="none" />
      <circle cx="236" cy="94" r="40" strokeDasharray="3 6" strokeWidth="1.500" className="spin-slow" />
      <circle cx="236" cy="94" r="5" fill="currentColor" stroke="none" className="fade-in-el" style={{ transitionDelay: "1.2s" }} />
      <path d="M139 94h92" strokeOpacity=".5" strokeDasharray="2 5" />
    </svg>
  );
}

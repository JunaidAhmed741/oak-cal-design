import { useEffect, useRef } from "react";

/**
 * Hand-built perspective renderer: a wireframe terrain with a glowing "gap" valley
 * running through it. A scan line sweeps across the land and annotated markers
 * sit inside the whitespace. Reacts to the pointer with gentle yaw / pitch.
 */

const COLS = 70;
const ROWS = 46;
const XR = 3.2;
const Z0 = -2.2;
const Z1 = 2.6;
const VS = 0.95;
const DIST = 5.2;

const gapX = (z: number) => 0.45 * Math.sin(z * 1.05 + 0.4);

function field(x: number, z: number) {
  const d = x - gapX(z);
  const gap = Math.exp(-(d * d) / (2 * 0.27 * 0.27));
  const rise = Math.min(1, Math.abs(d) / 1.4);
  const n =
    0.5 * Math.sin(x * 1.4 + 0.7) * Math.cos(z * 1.2) +
    0.28 * Math.sin(x * 2.9 - z * 2.1) +
    0.12 * Math.sin(x * 5.3 + z * 4.1);
  const h = (n * 0.6 + 0.55) * (0.22 + 0.78 * rise) - gap * 0.5;
  return { h, gap };
}

const MARKERS = [
  { z: -1.05, label: "Whitespace identified" },
  { z: 0.55, label: "Opportunity mapped" },
  { z: 2.0, label: "Revenue path" },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mixColor = (c1: number[], c2: number[], t: number) =>
  `rgb(${Math.round(lerp(c1[0], c2[0], t))},${Math.round(lerp(c1[1], c2[1], t))},${Math.round(lerp(c1[2], c2[2], t))})`;

export function Terrain3D({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- static geometry ---
    const W1 = COLS + 1;
    const nV = W1 * (ROWS + 1);
    const X = new Float32Array(nV);
    const Z = new Float32Array(nV);
    const H = new Float32Array(nV);
    const G = new Float32Array(nV);
    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        const i = r * W1 + c;
        const x = lerp(-XR, XR, c / COLS);
        const z = lerp(Z0, Z1, r / ROWS);
        const f = field(x, z);
        X[i] = x;
        Z[i] = z;
        H[i] = f.h;
        G[i] = f.gap;
      }
    }
    const nC = COLS * ROWS;
    const fills: string[] = new Array(nC);
    const edge = new Float32Array(nC);
    const cellGap = new Float32Array(nC);
    const cellH = new Float32Array(nC);
    const cellZ = new Float32Array(nC);
    const ink = [20, 16, 12];
    const warm = [74, 40, 8];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const k = r * COLS + c;
        const i0 = r * W1 + c;
        const g = (G[i0] + G[i0 + 1] + G[i0 + W1] + G[i0 + W1 + 1]) / 4;
        cellGap[k] = g;
        cellH[k] = (H[i0] + H[i0 + 1] + H[i0 + W1] + H[i0 + W1 + 1]) / 4;
        cellZ[k] = Z[i0];
        fills[k] = mixColor(ink, warm, Math.min(1, g * 1.1));
        const ex = 1 - Math.abs(X[i0]) / XR;
        const ez = Math.min(1, (r / ROWS) * 5, (1 - r / ROWS) * 3.2 + 0.1);
        edge[k] = Math.max(0, Math.min(1, Math.pow(Math.max(ex, 0), 0.55) * ez * 1.15));
      }
    }

    const PX = new Float32Array(nV);
    const PY = new Float32Array(nV);
    const PZ = new Float32Array(nV);
    const order: number[] = Array.from({ length: nC }, (_, i) => i);
    const depth = new Float32Array(nC);

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(performance.now() + 4000);
    });
    ro.observe(canvas);

    // --- pointer ---
    let mx = 0.5;
    let my = 0.5;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let yaw = 0.3;
    let pitch = 0.62;
    const t0 = performance.now();

    const proj = (x: number, y: number, z: number, cy_: number, sy_: number, cp: number, sp: number, f: number, cx: number, cy: number) => {
      const x1 = x * cy_ + z * sy_;
      const z1 = -x * sy_ + z * cy_;
      const y2 = y * cp + z1 * sp;
      const z2 = -y * sp + z1 * cp + DIST;
      const k = f / z2;
      return [cx + x1 * k, cy - y2 * k, z2] as const;
    };

    function draw(now: number) {
      const t = now - t0;
      const wide = w >= 1024;
      const f = wide ? Math.min(h * 1.05, w * 0.62) : w * 1.0;
      const cx = wide ? w * 0.63 : w * 0.5;
      const cy = wide ? h * 0.56 : h * 0.74;

      const grow = reduce ? 1 : Math.min(1, t / 2600);
      const ge = 1 - Math.pow(1 - grow, 3);

      const targetYaw = 0.3 + Math.sin(t / 9000) * 0.1 + (mx - 0.5) * 0.4;
      const targetPitch = 0.62 + (my - 0.5) * -0.14;
      yaw += (targetYaw - yaw) * 0.045;
      pitch += (targetPitch - pitch) * 0.045;
      const cy_ = Math.cos(yaw);
      const sy_ = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      for (let i = 0; i < nV; i++) {
        const y = H[i] * ge * VS;
        const x1 = X[i] * cy_ + Z[i] * sy_;
        const z1 = -X[i] * sy_ + Z[i] * cy_;
        const y2 = y * cp + z1 * sp;
        const z2 = -y * sp + z1 * cp + DIST;
        const k = f / z2;
        PX[i] = cx + x1 * k;
        PY[i] = cy - y2 * k;
        PZ[i] = z2;
      }
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i0 = r * W1 + c;
          depth[r * COLS + c] = PZ[i0] + PZ[i0 + 1] + PZ[i0 + W1] + PZ[i0 + W1 + 1];
        }
      }
      order.sort((a, b) => depth[b] - depth[a]);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";

      const scanPhase = reduce ? 0.5 : (t / 7000) % 1.35;
      const scanZ = Z0 + scanPhase * (Z1 - Z0) * 1.1;

      for (let n = 0; n < nC; n++) {
        const k = order[n];
        const r = (k / COLS) | 0;
        const c = k - r * COLS;
        const i0 = r * W1 + c;
        const i1 = i0 + 1;
        const i2 = i0 + W1 + 1;
        const i3 = i0 + W1;
        ctx.beginPath();
        ctx.moveTo(PX[i0], PY[i0]);
        ctx.lineTo(PX[i1], PY[i1]);
        ctx.lineTo(PX[i2], PY[i2]);
        ctx.lineTo(PX[i3], PY[i3]);
        ctx.closePath();
        const e = edge[k];
        ctx.globalAlpha = Math.min(1, e * 2.2);
        ctx.fillStyle = fills[k];
        ctx.fill();
        if (e < 0.02) continue;
        const g = cellGap[k];
        const sd = Math.abs(cellZ[k] - scanZ);
        if (sd < 0.14) {
          const s = 1 - sd / 0.14;
          ctx.strokeStyle = `rgba(182,200,42,${0.35 + 0.65 * s})`;
          ctx.lineWidth = 1 + s * 0.9;
          ctx.globalAlpha = e;
        } else if (g > 0.3) {
          ctx.strokeStyle = "#ff9900";
          ctx.lineWidth = 1;
          ctx.globalAlpha = e * (0.45 + g * 0.55);
        } else {
          ctx.strokeStyle = "#f3e6d0";
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = e * (0.1 + Math.max(0, cellH[k]) * 0.2);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // --- markers inside the gap ---
      const showLabels = w > 700 && ge > 0.98;
      MARKERS.forEach((m, idx) => {
        const x = gapX(m.z);
        const y0 = field(x, m.z).h * ge * VS;
        const [sx0, sy0] = proj(x, y0, m.z, cy_, sy_, cp, sp, f, cx, cy);
        const [sx1, sy1] = proj(x, y0 + 0.55 * ge, m.z, cy_, sy_, cp, sp, f, cx, cy);
        const pulse = reduce ? 0.5 : ((t + idx * 560) % 2000) / 2000;
        ctx.strokeStyle = "rgba(255,153,0,0.9)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx0, sy0);
        ctx.lineTo(sx1, sy1);
        ctx.stroke();
        // ground ring
        ctx.beginPath();
        ctx.ellipse(sx0, sy0, 6 + pulse * 20, (6 + pulse * 20) * 0.5, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,153,0,${0.8 * (1 - pulse)})`;
        ctx.stroke();
        // node
        ctx.beginPath();
        ctx.arc(sx1, sy1, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#ff9900";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sx1, sy1, 9, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,153,0,0.4)";
        ctx.stroke();

        if (showLabels) {
          ctx.font = "600 12px Manrope, system-ui, sans-serif";
          const tw = ctx.measureText(m.label).width;
          const bx = sx1 + 18;
          const by = sy1 - 28;
          const bw = tw + 38;
          ctx.fillStyle = "rgba(20,16,12,0.88)";
          ctx.strokeStyle = "rgba(255,153,0,0.55)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, 26, 13);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = idx === 2 ? "#b6c82a" : idx === 1 ? "#e8b323" : "#ff9900";
          ctx.beginPath();
          ctx.arc(bx + 13, by + 13, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#faf6ee";
          ctx.fillText(m.label, bx + 24, by + 17);
          ctx.strokeStyle = "rgba(255,153,0,0.55)";
          ctx.beginPath();
          ctx.moveTo(sx1 + 6, sy1 - 4);
          ctx.lineTo(bx, by + 20);
          ctx.stroke();
        }
      });
    }

    let raf = 0;
    let visible = true;
    const loop = (now: number) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(canvas);
    if (reduce) draw(performance.now() + 4000);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}

import { useEffect, useRef, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/**
 * 2D canvas simulation of water molecules with hydrogen bonds.
 * - Each molecule is rendered as an oxygen + 2 hydrogens.
 * - Temperature controls average kinetic speed.
 * - When two molecules are close enough, a "hydrogen bond" line is drawn.
 *   Bond opacity weakens as temperature increases (bonds break faster).
 *
 * Beginner notes:
 *   - We don't simulate real physics, but we mimic how heat = motion = weaker bonds.
 */

type Mol = { x: number; y: number; vx: number; vy: number; a: number; va: number };

const MOL_COUNT = 32;
const BOND_DIST = 90;

export function WaterSimulation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const molsRef = useRef<Mol[]>([]);
  const tempRef = useRef<number>(25);
  const rafRef = useRef<number | null>(null);
  const statsRef = useRef({ bonds: 0, speed: 0 });

  const [temp, setTemp] = useState(25);
  const [stats, setStats] = useState({ bonds: 0, speed: 0 });

  // Init molecules once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    molsRef.current = Array.from({ length: MOL_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      a: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.04,
    }));
  }, []);

  // Sync temp to ref so the RAF loop reads live value
  useEffect(() => {
    tempRef.current = temp;
  }, [temp]);

  // Main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lastStatsTime = 0;

    const tick = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const T = tempRef.current; // 0..100
      // speed multiplier: 0.3 at 0°C, 3.5 at 100°C
      const speedMul = 0.3 + (T / 100) * 3.2;
      // bond opacity: 1 at 0°C, 0 above ~85°C
      const bondAlpha = Math.max(0, 1 - T / 85);

      // background
      const bgTop = `oklch(${0.97 - T * 0.001} ${0.04 + T * 0.0005} ${230 - T * 0.3})`;
      const bgBot = `oklch(${0.85 - T * 0.002} ${0.07 + T * 0.0006} ${230 - T * 0.4})`;
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, bgTop);
      grad.addColorStop(1, bgBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const mols = molsRef.current;

      // update positions
      let totalSpeed = 0;
      for (const m of mols) {
        if (!reduced) {
          m.x += m.vx * speedMul;
          m.y += m.vy * speedMul;
          m.a += m.va * speedMul;
        }
        // bounce
        if (m.x < 18) { m.x = 18; m.vx *= -1; }
        if (m.x > w - 18) { m.x = w - 18; m.vx *= -1; }
        if (m.y < 18) { m.y = 18; m.vy *= -1; }
        if (m.y > h - 18) { m.y = h - 18; m.vy *= -1; }
        totalSpeed += Math.hypot(m.vx, m.vy) * speedMul;
      }

      // hydrogen bonds
      let bondCount = 0;
      ctx.lineCap = "round";
      for (let i = 0; i < mols.length; i++) {
        for (let j = i + 1; j < mols.length; j++) {
          const a = mols[i];
          const b = mols[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < BOND_DIST) {
            const strength = (1 - d / BOND_DIST) * bondAlpha;
            if (strength > 0.05) {
              bondCount++;
              ctx.strokeStyle = `oklch(0.7 0.15 230 / ${strength.toFixed(3)})`;
              ctx.lineWidth = 1 + strength * 2;
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }
      ctx.setLineDash([]);

      // draw molecules
      for (const m of mols) {
        // hydrogens
        const hx1 = m.x + Math.cos(m.a - 0.9) * 14;
        const hy1 = m.y + Math.sin(m.a - 0.9) * 14;
        const hx2 = m.x + Math.cos(m.a + 0.9) * 14;
        const hy2 = m.y + Math.sin(m.a + 0.9) * 14;

        ctx.strokeStyle = "oklch(0.4 0.08 250 / 0.7)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(hx1, hy1);
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(hx2, hy2);
        ctx.stroke();

        // hydrogens
        ctx.fillStyle = "oklch(0.92 0.04 220)";
        ctx.beginPath(); ctx.arc(hx1, hy1, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hx2, hy2, 5, 0, Math.PI * 2); ctx.fill();

        // oxygen
        const og = ctx.createRadialGradient(m.x - 3, m.y - 3, 1, m.x, m.y, 10);
        og.addColorStop(0, "oklch(0.78 0.18 245)");
        og.addColorStop(1, "oklch(0.32 0.14 255)");
        ctx.fillStyle = og;
        ctx.beginPath(); ctx.arc(m.x, m.y, 10, 0, Math.PI * 2); ctx.fill();
      }

      statsRef.current = { bonds: bondCount, speed: totalSpeed / mols.length };
      if (t - lastStatsTime > 250) {
        setStats({ ...statsRef.current });
        lastStatsTime = t;
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  const stateLabel =
    temp < 15 ? "Solid-like (Strong bonds)" :
    temp < 60 ? "Liquid (Bonds breaking & reforming)" :
    temp < 90 ? "Hot liquid (Many bonds broken)" :
    "Near-vapor (Bonds mostly gone)";

  const maxBonds = MOL_COUNT * 3;
  const bondPct = Math.min(100, Math.round((stats.bonds / maxBonds) * 100));

  return (
    <Card className="overflow-hidden shadow-card border-primary/20">
      <div className="grid lg:grid-cols-[1fr_120px_320px]">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px] bg-secondary">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
          <div className="absolute top-3 left-3 rounded-full bg-background/80 backdrop-blur px-3 py-1 text-xs font-mono">
            🌡 {temp}°C
          </div>
          <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-background/80 backdrop-blur px-3 py-2 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Legend:</span> blue = oxygen,
            light = hydrogen, dashed lines = hydrogen bonds.
          </div>
        </div>

        <div className="flex items-center justify-center py-6 lg:py-8 bg-gradient-to-b from-secondary/40 to-card border-y lg:border-y-0 lg:border-x border-primary/10">
          <Thermometer temperature={temp} />
        </div>

        <div className="p-6 space-y-6 bg-card">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold">Temperature</label>
              <span className="font-mono text-primary font-bold">{temp}°C</span>
            </div>
            <Slider
              value={[temp]}
              min={0}
              max={100}
              step={1}
              onValueChange={(v) => setTemp(v[0])}
            />
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">
              <span>❄ Cold</span><span>Room</span><span>🔥 Hot</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setTemp(5)}>Ice (5°)</Button>
            <Button size="sm" variant="outline" onClick={() => setTemp(25)}>Room</Button>
            <Button size="sm" variant="outline" onClick={() => setTemp(90)}>Hot (90°)</Button>
          </div>

          <div className="space-y-3">
            <Stat label="Bond strength" value={`${bondPct}%`} bar={bondPct} />
            <Stat
              label="Molecule speed"
              value={stats.speed.toFixed(2)}
              bar={Math.min(100, (stats.speed / 4) * 100)}
            />
            <div className="rounded-lg bg-primary/10 border border-primary/20 px-3 py-2">
              <div className="text-[10px] uppercase tracking-wider text-primary font-semibold">State</div>
              <div className="text-sm font-semibold">{stateLabel}</div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Stat({ label, value, bar }: { label: string; value: string; bar: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-semibold">{value}</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
          style={{ width: `${bar}%` }}
        />
      </div>
    </div>
  );
}

/** Linear interpolate hex colors along stops. t in [0,1]. */
function lerpColor(t: number) {
  const stops = [
    { p: 0,    c: [56, 189, 248] },  // cyan
    { p: 0.35, c: [59, 130, 246] },  // blue
    { p: 0.7,  c: [249, 115, 22] },  // orange
    { p: 1,    c: [239, 68, 68]  },  // red
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    if (t >= a.p && t <= b.p) {
      const k = (t - a.p) / (b.p - a.p);
      const r = Math.round(a.c[0] + (b.c[0] - a.c[0]) * k);
      const g = Math.round(a.c[1] + (b.c[1] - a.c[1]) * k);
      const bl = Math.round(a.c[2] + (b.c[2] - a.c[2]) * k);
      return `rgb(${r}, ${g}, ${bl})`;
    }
  }
  return `rgb(${stops[0].c.join(",")})`;
}

function Thermometer({ temperature }: { temperature: number }) {
  const t = Math.max(0, Math.min(100, temperature)) / 100;
  const color = lerpColor(t);

  const tubeX = 30;
  const tubeW = 20;
  const tubeTop = 20;
  const tubeBottom = 240;
  const tubeH = tubeBottom - tubeTop;
  const bulbCx = 40;
  const bulbCy = 260;
  const bulbR = 22;

  const fillH = tubeH * t;
  const fillY = tubeBottom - fillH;

  const stateShort =
    temperature < 15 ? "Ice" :
    temperature < 40 ? "Cool" :
    temperature < 70 ? "Warm" :
    temperature < 95 ? "Hot" : "Boiling";

  const pulse = Math.max(0.6, 1.8 - t * 1.4);

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <svg
        viewBox="0 0 80 300"
        className="h-[260px] lg:h-[320px] w-auto"
        style={{ filter: `drop-shadow(0 0 ${4 + t * 14}px ${color})` }}
      >
        <defs>
          <linearGradient id="thermo-glass" x1="0" x2="1">
            <stop offset="0" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="0.5" stopColor="rgba(255,255,255,0.45)" />
            <stop offset="1" stopColor="rgba(255,255,255,0.1)" />
          </linearGradient>
          <linearGradient id="thermo-merc" x1="0" x2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.7" />
            <stop offset="0.5" stopColor={color} />
            <stop offset="1" stopColor={color} stopOpacity="0.7" />
          </linearGradient>
        </defs>

        <path
          d={`M ${tubeX} ${tubeTop + 4}
              a 10 10 0 0 1 10 -10
              a 10 10 0 0 1 10 10
              L ${tubeX + tubeW} ${tubeBottom}
              A ${bulbR} ${bulbR} 0 1 1 ${tubeX} ${tubeBottom}
              Z`}
          fill="url(#thermo-glass)"
          stroke="rgba(120,150,180,0.6)"
          strokeWidth="1.5"
        />

        <circle cx={bulbCx} cy={bulbCy} r={bulbR - 4} fill="url(#thermo-merc)">
          <animate
            attributeName="r"
            values={`${bulbR - 5};${bulbR - 3};${bulbR - 5}`}
            dur={`${pulse}s`}
            repeatCount="indefinite"
          />
        </circle>

        <rect
          x={tubeX + 3}
          y={fillY}
          width={tubeW - 6}
          height={fillH + 6}
          rx={(tubeW - 6) / 2}
          fill="url(#thermo-merc)"
          style={{ transition: "y 220ms ease, height 220ms ease" }}
        />

        {[0, 25, 50, 75, 100].map((v) => {
          const y = tubeBottom - (v / 100) * tubeH;
          return (
            <g key={v}>
              <line
                x1={tubeX + tubeW + 3}
                x2={tubeX + tubeW + 11}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeWidth="1.2"
                className="text-muted-foreground"
              />
              <text
                x={tubeX + tubeW + 14}
                y={y + 3}
                fontSize="9"
                fill="currentColor"
                className="text-muted-foreground font-mono"
              >
                {v}°
              </text>
            </g>
          );
        })}
      </svg>

      <div className="text-center">
        <div className="font-mono text-lg font-bold" style={{ color }}>
          {temperature}°C
        </div>
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
          {stateShort}
        </div>
      </div>
    </div>
  );
}

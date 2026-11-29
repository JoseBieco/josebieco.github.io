"use client";

import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Box, IconButton, Tooltip, Typography, useTheme } from "@mui/material";
import ReplayIcon from "@mui/icons-material/Replay";
import { firaCode } from "@/lib/theme";
import { easeOut, seeded, useLoopClock } from "@/lib/useLoopClock";

const W = 320;
const H = 180;

/* ------------------------------------------------------------------ */
/* Moldura comum                                                       */
/* ------------------------------------------------------------------ */

interface FrameProps {
  title: string;
  caption: string;
  status: ReactNode;
  replayLabel: string;
  onReplay: () => void;
  showReplay: boolean;
  children: ReactNode;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

function VisualFrame({
  title,
  caption,
  status,
  replayLabel,
  onReplay,
  showReplay,
  children,
  svgRef,
}: FrameProps) {
  // Simulações só existem no navegador: desenhar após montar evita diferenças
  // de ponto flutuante entre servidor e cliente na hidratação.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <Box
      component="article"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "relative",
          bgcolor: "background.default",
          borderBottom: 1,
          borderColor: "divider",
          // Grade sutil, como papel milimetrado
          backgroundImage: (t) =>
            `linear-gradient(${t.palette.divider}55 1px, transparent 1px), linear-gradient(90deg, ${t.palette.divider}55 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      >
        <Box
          component="svg"
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={caption}
          sx={{ display: "block", width: "100%", height: "auto" }}
        >
          {mounted && children}
        </Box>
        {showReplay && (
          <Tooltip title={replayLabel} enterDelay={300}>
            <IconButton
              size="small"
              onClick={onReplay}
              aria-label={`${replayLabel}: ${title}`}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                bgcolor: "background.paper",
                border: 1,
                borderColor: "divider",
              }}
            >
              <ReplayIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Box>
      <Box sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}>
        <Typography variant="h3" component="h3" sx={{ fontSize: "1.0625rem" }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65, flexGrow: 1 }}>
          {caption}
        </Typography>
        <Typography
          variant="caption"
          aria-hidden="true"
          sx={{
            fontFamily: firaCode.style.fontFamily,
            color: "text.secondary",
            fontVariantNumeric: "tabular-nums",
            display: "flex",
            gap: 1.5,
            flexWrap: "wrap",
            minHeight: 20,
          }}
        >
          {mounted && status}
        </Typography>
      </Box>
    </Box>
  );
}

interface VisualProps {
  title: string;
  caption: string;
  replay: string;
  labels: Record<string, string>;
}

const fmt = (n: number, d = 2) => n.toFixed(d);
const pad = (n: number) => String(n).padStart(2, "0");

function usePalette() {
  const theme = useTheme();
  return {
    primary: theme.palette.primary.main,
    secondary: theme.palette.secondary.main,
    warn: theme.palette.warning.main,
    muted: theme.palette.text.secondary,
    paper: theme.palette.background.paper,
    violet: theme.palette.mode === "dark" ? "#C084FC" : "#7C3AED",
  };
}

/* ------------------------------------------------------------------ */
/* 1. Otimização Bilevel: o líder decide x, o seguidor reage com y*(x) */
/* ------------------------------------------------------------------ */

const BL_STEP_MS = 650;
const reaction = (x: number) => 0.5 + 0.32 * Math.sin(2 * Math.PI * 1.25 * x + 0.5);
const leaderF = (x: number, y: number) => 0.9 * (x - 0.62) ** 2 + (y - 0.22) ** 2;
const induced = (x: number) => leaderF(x, reaction(x));

const bilevelRun = (() => {
  // Líder: varredura grossa e depois refinamento em torno do melhor ponto
  const xs: number[] = [];
  for (let i = 0; i < 9; i++) xs.push(0.06 + i * 0.11);
  let best = xs.reduce((b, x) => (induced(x) < induced(b) ? x : b), xs[0]);
  for (const d of [-0.05, 0.05, -0.025, 0.025]) {
    const x = Math.min(Math.max(best + d, 0.02), 0.98);
    xs.push(x);
    if (induced(x) < induced(best)) best = x;
  }
  const curve = Array.from({ length: 81 }, (_, i) => induced(i / 80));
  return { xs, curve, max: Math.max(...curve) * 1.08 };
})();
const BL_CYCLE = bilevelRun.xs.length * BL_STEP_MS + 2200;

// Painel do líder (esquerda) e do seguidor (direita)
const BL = { lx0: 18, lx1: 190, fx0: 214, fx1: 304, y0: 34, y1: 160 };
const blLx = (x: number) => BL.lx0 + x * (BL.lx1 - BL.lx0);
const blLy = (v: number) => BL.y1 - (v / bilevelRun.max) * (BL.y1 - BL.y0);
const blFx = (y: number) => BL.fx0 + y * (BL.fx1 - BL.fx0);
const blFy = (g: number) => BL.y1 - (g / 0.7) * (BL.y1 - BL.y0);

const blCurvePath = `M${bilevelRun.curve
  .map((v, i) => `${fmt(blLx(i / 80), 1)},${fmt(blLy(v), 1)}`)
  .join(" L")}`;

export function BilevelVisual({ title, caption, replay, labels }: VisualProps) {
  const ref = useRef<SVGSVGElement>(null);
  const c = usePalette();
  const { xs } = bilevelRun;
  const { t, restart, reduce } = useLoopClock(ref, {
    cycle: BL_CYCLE,
    staticAt: xs.length * BL_STEP_MS,
  });

  const k = Math.min(Math.floor(t / BL_STEP_MS), xs.length - 1);
  const frac = easeOut(((t % BL_STEP_MS) / BL_STEP_MS) / 0.55);
  const x = xs[k];
  const r = reaction(x);
  const rPrev = reaction(xs[Math.max(k - 1, 0)]);
  // O seguidor "rola" até o mínimo da sua parábola para o x atual
  const yNow = k === 0 ? r : rPrev + (r - rPrev) * frac;
  // O ponto do líder só aparece depois da resposta do seguidor
  const shown = xs.slice(0, frac >= 1 || k === 0 ? k + 1 : k);
  const bestX = shown.reduce((b, v) => (induced(v) < induced(b) ? v : b), shown[0] ?? x);

  const parabola = Array.from({ length: 41 }, (_, i) => {
    const y = i / 40;
    return `${fmt(blFx(y), 1)},${fmt(blFy((y - r) ** 2), 1)}`;
  });

  return (
    <VisualFrame
      title={title}
      caption={caption}
      replayLabel={replay}
      onReplay={restart}
      showReplay={!reduce}
      svgRef={ref}
      status={
        <>
          <span>x = {fmt(x)}</span>
          <span style={{ color: c.secondary }}>y*(x) = {fmt(r)}</span>
          <span style={{ color: c.warn }}>★ F = {fmt(induced(bestX), 3)}</span>
        </>
      }
    >
      <text x={BL.lx0} y={20} fill={c.muted} fontSize={10} fontFamily="monospace">
        {labels.leader}: min F(x, y*(x))
      </text>
      <text x={BL.fx0} y={20} fill={c.muted} fontSize={10} fontFamily="monospace">
        {labels.follower}
      </text>
      <line x1={202} y1={30} x2={202} y2={H - 12} stroke={c.muted} strokeOpacity={0.25} strokeDasharray="2 3" />

      {/* Líder: função induzida (tracejada) e avaliações */}
      <path d={blCurvePath} stroke={c.primary} strokeOpacity={0.35} strokeWidth={1.25} strokeDasharray="3 3" fill="none" />
      <line x1={blLx(x)} y1={BL.y0} x2={blLx(x)} y2={BL.y1} stroke={c.primary} strokeOpacity={0.25} />
      {shown.map((v, i) => (
        <circle key={i} cx={blLx(v)} cy={blLy(induced(v))} r={3.5} fill={c.primary} fillOpacity={0.85} />
      ))}
      <text x={blLx(bestX)} y={blLy(induced(bestX)) + 16} fill={c.warn} fontSize={12} textAnchor="middle">
        ★
      </text>

      {/* Seguidor: sua parábola muda com x; ele responde com o mínimo */}
      <polyline points={parabola.join(" ")} stroke={c.secondary} strokeWidth={1.75} fill="none" />
      <circle cx={blFx(yNow)} cy={blFy((yNow - r) ** 2)} r={5.5} fill={c.secondary} stroke={c.paper} strokeWidth={2} />
      <text x={(BL.fx0 + BL.fx1) / 2} y={H - 4} fill={c.muted} fontSize={9} fontFamily="monospace" textAnchor="middle">
        min g(x, y)
      </text>
    </VisualFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Aprendizado não supervisionado: k-means                          */
/* ------------------------------------------------------------------ */

const KM_K = 4;
const KM_STEP_MS = 700;

const kmeansRun = (() => {
  const rand = seeded(21);
  const gauss = () => {
    const u = Math.max(rand(), 1e-9);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const centers = [
    [70, 55],
    [235, 50],
    [95, 135],
    [240, 130],
  ];
  const points: [number, number][] = [];
  centers.forEach(([cx, cy]) => {
    // Arredonda para o HTML do servidor e do navegador baterem (hidratação)
    for (let i = 0; i < 16; i++)
      points.push([Math.round((cx + gauss() * 18) * 10) / 10, Math.round((cy + gauss() * 14) * 10) / 10]);
  });
  // Inicialização ruim de propósito: centróides amontoados
  let cent: [number, number][] = [
    [140, 70],
    [160, 80],
    [150, 100],
    [175, 95],
  ];
  const frames: { cent: [number, number][]; assign: number[] }[] = [
    { cent: cent.map((p) => [...p] as [number, number]), assign: points.map(() => -1) },
  ];
  let assign = points.map(() => -1);
  for (let it = 0; it < 8; it++) {
    const next = points.map(([x, y]) => {
      let b = 0;
      let bd = Infinity;
      cent.forEach(([cx, cy], j) => {
        const d = (x - cx) ** 2 + (y - cy) ** 2;
        if (d < bd) {
          bd = d;
          b = j;
        }
      });
      return b;
    });
    const changed = next.some((v, i) => v !== assign[i]);
    assign = next;
    frames.push({ cent: cent.map((p) => [...p] as [number, number]), assign: [...assign] });
    if (!changed) break;
    cent = cent.map((p, j) => {
      const mine = points.filter((_, i) => assign[i] === j);
      if (!mine.length) return p;
      return [
        mine.reduce((s, q) => s + q[0], 0) / mine.length,
        mine.reduce((s, q) => s + q[1], 0) / mine.length,
      ];
    });
    frames.push({ cent: cent.map((p) => [...p] as [number, number]), assign: [...assign] });
  }
  return { points, frames };
})();
const KM_CYCLE = kmeansRun.frames.length * KM_STEP_MS + 2000;

export function KMeansVisual({ title, caption, replay, labels }: VisualProps) {
  const ref = useRef<SVGSVGElement>(null);
  const c = usePalette();
  const { points, frames } = kmeansRun;
  const { t, restart, reduce } = useLoopClock(ref, {
    cycle: KM_CYCLE,
    staticAt: frames.length * KM_STEP_MS,
  });

  const k = Math.min(Math.floor(t / KM_STEP_MS), frames.length - 1);
  const frame = frames[k];
  const prev = frames[Math.max(k - 1, 0)];
  const frac = easeOut(((t % KM_STEP_MS) / KM_STEP_MS) / 0.6);
  const cent = frame.cent.map(([x, y], j) => [
    prev.cent[j][0] + (x - prev.cent[j][0]) * frac,
    prev.cent[j][1] + (y - prev.cent[j][1]) * frac,
  ]);
  const colors = [c.primary, c.secondary, c.warn, c.violet];
  const inertia = points.reduce((s, [x, y], i) => {
    const a = frame.assign[i];
    if (a < 0) return s;
    return s + ((x - frame.cent[a][0]) ** 2 + (y - frame.cent[a][1]) ** 2) / 100;
  }, 0);
  const iter = Math.ceil(k / 2);

  return (
    <VisualFrame
      title={title}
      caption={caption}
      replayLabel={replay}
      onReplay={restart}
      showReplay={!reduce}
      svgRef={ref}
      status={
        <>
          <span>{labels.iteration} {pad(iter)}</span>
          <span>k = {KM_K}</span>
          <span>{labels.inertia} {inertia ? fmt(inertia, 0) : "—"}</span>
        </>
      }
    >
      {points.map(([x, y], i) => {
        const a = frame.assign[i];
        return a < 0 ? null : (
          <line key={`l${i}`} x1={x} y1={y} x2={cent[a][0]} y2={cent[a][1]} stroke={colors[a]} strokeOpacity={0.18} />
        );
      })}
      {points.map(([x, y], i) => {
        const a = frame.assign[i];
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={3}
            fill={a < 0 ? c.muted : colors[a]}
            fillOpacity={a < 0 ? 0.45 : 0.9}
            style={{ transition: "fill 250ms ease, fill-opacity 250ms ease" }}
          />
        );
      })}
      {cent.map(([x, y], j) => (
        <g key={j} transform={`translate(${fmt(x, 1)} ${fmt(y, 1)})`}>
          <rect x={-6} y={-6} width={12} height={12} rx={2} fill={colors[j]} stroke={c.paper} strokeWidth={2} transform="rotate(45)" />
        </g>
      ))}
    </VisualFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Busca Tabu num relevo com mínimo local e global                  */
/* ------------------------------------------------------------------ */

const T_N = 40;
const T_STEPS = 18;
const T_STEP_MS = 420;
const T_CYCLE = T_STEPS * T_STEP_MS + 2200;
const T_TENURE = 6;

const tabuRun = (() => {
  let f: number[] = [];
  for (let i = 0; i < T_N; i++) {
    f.push(
      0.5 + 0.3 * Math.sin(i * 0.55) + 0.2 * Math.sin(i * 0.23 + 2) - 0.35 * Math.exp(-(((i - 31) / 2.5) ** 2)),
    );
  }
  const mn = Math.min(...f);
  const mx = Math.max(...f);
  f = f.map((v) => (v - mn) / (mx - mn));

  let cur = 3;
  let best = cur;
  const tabu = [cur];
  const frames = [{ cur, best, tabu: [...tabu] }];
  for (let k = 0; k < T_STEPS; k++) {
    let cand = -1;
    for (let d = -4; d <= 4; d++) {
      const j = cur + d;
      if (d === 0 || j < 0 || j >= T_N) continue;
      // Critério de aspiração: tabu liberado se melhora o melhor global
      const ok = !tabu.includes(j) || f[j] < f[best];
      if (ok && (cand === -1 || f[j] < f[cand])) cand = j;
    }
    if (cand === -1) break;
    cur = cand;
    tabu.push(cur);
    if (tabu.length > T_TENURE) tabu.shift();
    if (f[cur] < f[best]) best = cur;
    frames.push({ cur, best, tabu: [...tabu] });
  }
  return { f, frames };
})();

const tx = (i: number) => 20 + (i * (W - 40)) / (T_N - 1);
const tY = (v: number) => H - 30 - v * 115; // f alto = pico; f baixo = vale
const landscapePath = `M${tabuRun.f.map((v, i) => `${fmt(tx(i), 1)},${fmt(tY(v), 1)}`).join(" L")}`;

export function TabuSearchVisual({ title, caption, replay, labels }: VisualProps) {
  const ref = useRef<SVGSVGElement>(null);
  const c = usePalette();
  const { frames, f } = tabuRun;
  const { t, restart, reduce } = useLoopClock(ref, {
    cycle: T_CYCLE,
    staticAt: frames.length * T_STEP_MS,
  });

  const k = Math.min(Math.floor(t / T_STEP_MS), frames.length - 1);
  const frame = frames[k];
  const prev = frames[Math.max(k - 1, 0)];
  const frac = k === 0 ? 1 : easeOut(((t % T_STEP_MS) / T_STEP_MS) / 0.6);
  const px = tx(prev.cur) + (tx(frame.cur) - tx(prev.cur)) * frac;
  // Salto em arco entre soluções vizinhas (o "movimento" da busca)
  const py =
    tY(f[prev.cur]) + (tY(f[frame.cur]) - tY(f[prev.cur])) * frac - Math.sin(Math.PI * frac) * 14;

  return (
    <VisualFrame
      title={title}
      caption={caption}
      replayLabel={replay}
      onReplay={restart}
      showReplay={!reduce}
      svgRef={ref}
      status={
        <>
          <span>{labels.iteration} {pad(k)}</span>
          <span style={{ color: c.warn }}>★ {labels.best} {fmt(f[frame.best])}</span>
          <span style={{ color: c.secondary }}>× tabu</span>
        </>
      }
    >
      <path d={`${landscapePath} L${tx(T_N - 1)},${H} L${tx(0)},${H} Z`} fill={c.primary} fillOpacity={0.07} />
      <path d={landscapePath} stroke={c.primary} strokeOpacity={0.6} strokeWidth={1.75} fill="none" />
      <polyline
        points={frames
          .slice(0, k + 1)
          .map((fr) => `${fmt(tx(fr.cur), 1)},${fmt(tY(f[fr.cur]) - 10, 1)}`)
          .join(" ")}
        stroke={c.muted}
        strokeOpacity={0.35}
        strokeWidth={1}
        fill="none"
      />
      {frame.tabu.slice(0, -1).map((i) => (
        <text key={i} x={tx(i)} y={tY(f[i]) + 4} fill={c.secondary} fontSize={12} fontFamily="monospace" textAnchor="middle">
          ×
        </text>
      ))}
      <text x={tx(frame.best)} y={tY(f[frame.best]) + 18} fill={c.warn} fontSize={12} textAnchor="middle">
        ★
      </text>
      <circle cx={px} cy={py} r={6.5} fill={c.primary} stroke={c.paper} strokeWidth={2} />
    </VisualFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Branch and Bound numa mochila 0/1                                */
/* ------------------------------------------------------------------ */

type BBStatus = "branch" | "infeasible" | "pruned" | "incumbent";
interface BBNode {
  path: number[];
  bound: number;
  status: BBStatus;
  incumbent: number;
}

const BB_STEP_MS = 380;

const bbRun = (() => {
  const items = [
    { v: 8, w: 4 },
    { v: 11, w: 6 },
    { v: 6, w: 4 },
    { v: 9, w: 6 },
  ].sort((a, b) => b.v / b.w - a.v / a.w);
  const C = 13;
  const relax = (fixed: number[]) => {
    let w = 0;
    let v = 0;
    fixed.forEach((x, i) => {
      if (x) {
        w += items[i].w;
        v += items[i].v;
      }
    });
    if (w > C) return null;
    // Limitante da relaxação linear (mochila fracionária)
    let b = v;
    let cap = C - w;
    for (let i = fixed.length; i < items.length; i++) {
      if (items[i].w <= cap) {
        cap -= items[i].w;
        b += items[i].v;
      } else {
        b += (items[i].v * cap) / items[i].w;
        break;
      }
    }
    return { b, v };
  };
  let inc = -1;
  const nodes: BBNode[] = [];
  const dfs = (fixed: number[]) => {
    const r = relax(fixed);
    let status: BBStatus = "branch";
    if (!r) status = "infeasible";
    else if (r.b <= inc + 1e-9) status = "pruned";
    else if (fixed.length === items.length) {
      status = "incumbent";
      inc = Math.max(inc, r.v);
    }
    nodes.push({ path: fixed, bound: r ? r.b : 0, status, incumbent: inc });
    if (status === "branch") {
      dfs([...fixed, 1]);
      dfs([...fixed, 0]);
    }
  };
  dfs([]);
  return { nodes, depth: items.length };
})();
const BB_CYCLE = bbRun.nodes.length * BB_STEP_MS + 2400;

const bbPos = (path: number[]) => {
  let lo = 0;
  let hi = 1;
  path.forEach((bit) => {
    const mid = (lo + hi) / 2;
    if (bit) hi = mid;
    else lo = mid;
  });
  return {
    x: 16 + ((lo + hi) / 2) * (W - 32),
    y: 20 + path.length * ((H - 40) / bbRun.depth),
  };
};

export function BranchAndBoundVisual({ title, caption, replay, labels }: VisualProps) {
  const ref = useRef<SVGSVGElement>(null);
  const c = usePalette();
  const { nodes } = bbRun;
  const { t, restart, reduce } = useLoopClock(ref, {
    cycle: BB_CYCLE,
    staticAt: nodes.length * BB_STEP_MS,
  });

  const k = Math.min(Math.floor(t / BB_STEP_MS), nodes.length - 1);
  const frac = easeOut(((t % BB_STEP_MS) / BB_STEP_MS) / 0.7);
  const visible = nodes.slice(0, k + 1);
  const current = nodes[k];
  const pruned = visible.filter((n) => n.status === "pruned" || n.status === "infeasible").length;
  const color: Record<BBStatus, string> = {
    branch: c.primary,
    infeasible: c.muted,
    pruned: c.secondary,
    incumbent: c.warn,
  };

  return (
    <VisualFrame
      title={title}
      caption={caption}
      replayLabel={replay}
      onReplay={restart}
      showReplay={!reduce}
      svgRef={ref}
      status={
        <>
          <span>{labels.nodes} {pad(visible.length)}</span>
          <span style={{ color: c.secondary }}>✂ {pruned}</span>
          <span>LP {fmt(current.bound, 1)}</span>
          <span style={{ color: c.warn }}>★ {current.incumbent < 0 ? "—" : current.incumbent}</span>
        </>
      }
    >
      {visible.map((n, i) => {
        if (!n.path.length) return null;
        const a = bbPos(n.path.slice(0, -1));
        const b = bbPos(n.path);
        const grow = i === k ? frac : 1;
        return (
          <line
            key={`e${i}`}
            x1={a.x}
            y1={a.y}
            x2={a.x + (b.x - a.x) * grow}
            y2={a.y + (b.y - a.y) * grow}
            stroke={c.muted}
            strokeOpacity={0.4}
            strokeDasharray={n.path[n.path.length - 1] ? undefined : "3 3"}
          />
        );
      })}
      {visible.map((n, i) => {
        const p = bbPos(n.path);
        const appear = i === k ? frac : 1;
        const dead = n.status === "infeasible" || n.status === "pruned";
        return (
          <g key={i} opacity={appear}>
            {n.status === "incumbent" ? (
              <text x={p.x} y={p.y + 5} fill={color.incumbent} fontSize={15} textAnchor="middle">
                ★
              </text>
            ) : (
              <circle
                cx={p.x}
                cy={p.y}
                r={i === k ? 6.5 : 5.5}
                fill={dead ? c.paper : color[n.status]}
                stroke={color[n.status]}
                strokeWidth={1.75}
              />
            )}
            {dead && (
              <text x={p.x} y={p.y + 3.5} fill={color[n.status]} fontSize={10} fontFamily="monospace" textAnchor="middle">
                ×
              </text>
            )}
          </g>
        );
      })}
      <text x={W - 10} y={H - 6} fill={c.muted} fontSize={9} fontFamily="monospace" textAnchor="end">
        ━ x=1  ┄ x=0
      </text>
    </VisualFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Epidemia SIR numa rede complexa                                  */
/* ------------------------------------------------------------------ */

const S_STEP_MS = 520;

const sirRun = (() => {
  const rand = seeded(3);
  const nodes: { x: number; y: number }[] = [];
  for (let r = 0; r < 4; r++)
    for (let col = 0; col < 7; col++)
      nodes.push({
        x: Math.round((30 + col * 43 + (rand() - 0.5) * 24) * 10) / 10,
        y: Math.round((30 + r * 40 + (rand() - 0.5) * 20) * 10) / 10,
      });

  // Cada nó liga-se aos 3 vizinhos mais próximos
  const set = new Set<string>();
  nodes.forEach((n, i) => {
    nodes
      .map((m, j) => [j, (m.x - n.x) ** 2 + (m.y - n.y) ** 2] as const)
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3)
      .forEach(([j]) => set.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });
  const edges = [...set].map((s) => s.split("-").map(Number) as [number, number]);
  const adj: number[][] = nodes.map(() => []);
  edges.forEach(([a, b]) => {
    adj[a].push(b);
    adj[b].push(a);
  });

  const r2 = seeded(11);
  let st = nodes.map(() => 0); // 0 = S, 1 = I, 2 = R
  const age = nodes.map(() => 0);
  st[10] = 1;
  const frames = [st.slice()];
  for (let k = 0; k < 18; k++) {
    const nx = st.slice();
    st.forEach((s, i) => {
      if (s !== 1) return;
      adj[i].forEach((j) => {
        if (st[j] === 0 && r2() < 0.5) nx[j] = 1;
      });
      age[i]++;
      if (age[i] >= 2) nx[i] = 2;
    });
    st = nx;
    frames.push(st.slice());
    if (!st.includes(1)) break;
  }
  return { nodes, edges, frames };
})();

const S_CYCLE = sirRun.frames.length * S_STEP_MS + 2000;

export function SirNetworkVisual({ title, caption, replay, labels }: VisualProps) {
  const ref = useRef<SVGSVGElement>(null);
  const c = usePalette();
  const { nodes, edges, frames } = sirRun;
  const { t, restart, reduce } = useLoopClock(ref, {
    cycle: S_CYCLE,
    staticAt: 8 * S_STEP_MS,
  });

  const k = Math.min(Math.floor(t / S_STEP_MS), frames.length - 1);
  const st = frames[k];
  const prev = frames[Math.max(k - 1, 0)];
  const frac = easeOut((t % S_STEP_MS) / 260);

  const colors = useMemo(() => [c.muted, c.warn, c.primary], [c.muted, c.warn, c.primary]);
  const count = (v: number) => st.filter((x) => x === v).length;

  return (
    <VisualFrame
      title={title}
      caption={caption}
      replayLabel={replay}
      onReplay={restart}
      showReplay={!reduce}
      svgRef={ref}
      status={
        <>
          <span>{labels.step} {pad(k)}</span>
          <span>● S {count(0)}</span>
          <span style={{ color: colors[1] }}>● I {count(1)}</span>
          <span style={{ color: colors[2] }}>● R {count(2)}</span>
        </>
      }
    >
      {edges.map(([a, b]) => {
        const hot = (st[a] === 1 && st[b] === 0) || (st[b] === 1 && st[a] === 0);
        return (
          <line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke={hot ? colors[1] : c.muted}
            strokeOpacity={hot ? 0.7 : 0.22}
            strokeWidth={hot ? 1.5 : 1}
          />
        );
      })}
      {nodes.map((n, i) => {
        const justInfected = st[i] === 1 && prev[i] === 0 && k > 0;
        return (
          <g key={i}>
            {/* Onda que se expande quando o nó é infectado */}
            {justInfected && !reduce && (
              <circle cx={n.x} cy={n.y} r={6 + frac * 10} fill="none" stroke={colors[1]} strokeOpacity={1 - frac} />
            )}
            <circle
              cx={n.x}
              cy={n.y}
              r={st[i] === 1 ? 6 : 5}
              fill={colors[st[i]]}
              fillOpacity={st[i] === 0 ? 0.5 : 1}
              style={{ transition: "fill 250ms ease, fill-opacity 250ms ease" }}
            />
          </g>
        );
      })}
    </VisualFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Problema inverso: deconvolução por iteração de Landweber         */
/* ------------------------------------------------------------------ */

const I_N = 64;
const I_KEYS = [0, 1, 2, 4, 7, 12, 20, 32, 50, 80, 120, 180, 260];
const I_STEP_MS = 380;
const I_CYCLE = I_KEYS.length * I_STEP_MS + 2200;

const inverseRun = (() => {
  const truth = Array.from({ length: I_N }, (_, i) => {
    let v = 0.15;
    if (i >= 12 && i < 26) v = 0.7;
    v += 0.6 * Math.exp(-(((i - 44) / 3.2) ** 2));
    return v;
  });
  // Operador de borramento gaussiano (simétrico, norma ≤ 1)
  const sigma = 3;
  const kernel: number[] = [];
  for (let d = -9; d <= 9; d++) kernel.push(Math.exp(-(d * d) / (2 * sigma * sigma)));
  const ks = kernel.reduce((a, b) => a + b, 0);
  const blur = (x: number[]) =>
    x.map((_, i) => {
      let s = 0;
      for (let d = -9; d <= 9; d++) {
        const j = Math.min(Math.max(i + d, 0), I_N - 1);
        s += x[j] * kernel[d + 9];
      }
      return s / ks;
    });
  const rand = seeded(5);
  const observed = blur(truth).map((v) => v + (rand() - 0.5) * 0.04);

  // x_{k+1} = x_k + τ Aᵀ(y − A x_k)
  let x = observed.slice();
  const frames: number[][] = [];
  const keys = new Set(I_KEYS);
  for (let k = 0; k <= I_KEYS[I_KEYS.length - 1]; k++) {
    if (keys.has(k)) frames.push(x.slice());
    const r = blur(x).map((v, i) => observed[i] - v);
    const g = blur(r);
    x = x.map((v, i) => v + 1.8 * g[i]);
  }
  return { truth, observed, frames };
})();

const ix = (i: number) => 16 + (i * (W - 32)) / (I_N - 1);
const iy = (v: number) => H - 22 - v * 120;
const toPath = (arr: number[]) => `M${arr.map((v, i) => `${fmt(ix(i), 1)},${fmt(iy(v), 1)}`).join(" L")}`;

export function InverseProblemVisual({ title, caption, replay, labels }: VisualProps) {
  const ref = useRef<SVGSVGElement>(null);
  const c = usePalette();
  const { truth, observed, frames } = inverseRun;
  const { t, restart, reduce } = useLoopClock(ref, {
    cycle: I_CYCLE,
    staticAt: frames.length * I_STEP_MS,
  });

  const k = Math.min(Math.floor(t / I_STEP_MS), frames.length - 1);
  const next = Math.min(k + 1, frames.length - 1);
  // Interpola entre os quadros-chave para a curva "fluir" em direção à solução
  const frac = easeOut((t % I_STEP_MS) / I_STEP_MS);
  const estimate = frames[k].map((v, i) => v + (frames[next][i] - v) * (k === next ? 0 : frac));
  const err = Math.sqrt(estimate.reduce((s, v, i) => s + (v - truth[i]) ** 2, 0) / I_N);

  return (
    <VisualFrame
      title={title}
      caption={caption}
      replayLabel={replay}
      onReplay={restart}
      showReplay={!reduce}
      svgRef={ref}
      status={
        <>
          <span>{labels.iteration} {I_KEYS[k]}</span>
          <span>{labels.error} {fmt(err, 3)}</span>
          <span>┄ {labels.truth}</span>
          <span style={{ color: c.primary }}>━ {labels.estimate}</span>
        </>
      }
    >
      <path d={toPath(truth)} stroke={c.muted} strokeOpacity={0.6} strokeWidth={1.25} strokeDasharray="3 3" fill="none" />
      {observed.map((v, i) =>
        i % 2 === 0 ? <circle key={i} cx={ix(i)} cy={iy(v)} r={1.6} fill={c.muted} fillOpacity={0.55} /> : null,
      )}
      <path d={toPath(estimate)} stroke={c.primary} strokeWidth={2.25} fill="none" strokeLinejoin="round" />
    </VisualFrame>
  );
}

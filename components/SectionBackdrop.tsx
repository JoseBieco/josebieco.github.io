"use client";

import { Box, useTheme } from "@mui/material";
import { seeded } from "@/lib/useLoopClock";

/**
 * Fundos decorativos ligados às linhas de pesquisa. Gerados de forma
 * determinística (mesmo desenho no servidor e no cliente), estáticos,
 * com no máximo um detalhe em movimento lento por seção.
 */
export type BackdropVariant = "contours" | "network";

const VW = 1200;
const VH = 700;
const f1 = (n: number) => n.toFixed(1);
const r1 = (n: number) => Math.round(n * 10) / 10;

/* Curvas de nível (relevo de uma função objetivo) + trajetória de descida */
const contours = (() => {
  const centers = [
    { x: 1040, y: 150, s: 1, ph: 0.4 },
    { x: 140, y: 330, s: 0.75, ph: 1.9 },
  ];
  const rings: string[] = [];
  centers.forEach((c) => {
    for (let l = 1; l <= 9; l++) {
      const r = l * 34 * c.s;
      const pts: string[] = [];
      for (let i = 0; i <= 72; i++) {
        const th = (i / 72) * Math.PI * 2;
        const rr = r * (1 + 0.16 * Math.sin(3 * th + c.ph + l * 0.15) + 0.07 * Math.cos(5 * th - c.ph));
        pts.push(`${f1(c.x + rr * Math.cos(th))},${f1(c.y + rr * 0.72 * Math.sin(th))}`);
      }
      rings.push(`M${pts.join(" L")}Z`);
    }
  });
  // Descida em zigue-zague até o mínimo, como um gradiente mal condicionado
  const path: [number, number][] = [];
  let x = 800;
  let y = 360;
  for (let k = 0; k < 9; k++) {
    path.push([x, y]);
    x += (1040 - x) * 0.32 + (k % 2 ? 26 : -26) * (1 - k / 9);
    y += (150 - y) * 0.32;
  }
  path.push([1040, 150]);
  return { rings, descent: path };
})();

/* Grafo esparso para o rodapé */
const network = (() => {
  const rand = seeded(12);
  const pts = Array.from({ length: 46 }, () => [r1(rand() * VW), r1(rand() * VH)] as [number, number]);
  const edges: [number, number][] = [];
  pts.forEach((p, i) => {
    pts
      .map((q, j) => [j, (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2] as const)
      .filter(([j]) => j > i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 2)
      .forEach(([j, d]) => {
        if (d < 200 ** 2) edges.push([i, j]);
      });
  });
  return { pts, edges };
})();

export default function SectionBackdrop({ variant }: { variant: BackdropVariant }) {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";
  const p = theme.palette.primary.main;
  const s = theme.palette.secondary.main;
  const a = dark ? 0.3 : 0.2;
  // Esmaece em direção à base para emendar com o conteúdo
  const mask = "linear-gradient(#000 35%, transparent 85%)";

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "max(100%, 1100px)",
        maxWidth: 1600,
        aspectRatio: `${VW} / ${VH}`,
        pointerEvents: "none",
        maskImage: mask,
        WebkitMaskImage: mask,
        "& .bd-anim": { animationPlayState: "running" },
        "@media (prefers-reduced-motion: reduce)": {
          "& .bd-anim": { animation: "none !important" },
        },
        "@keyframes bdRoll": {
          "0%": { offsetDistance: "0%", opacity: 0 },
          "8%": { opacity: 1 },
          "70%": { offsetDistance: "100%", opacity: 1 },
          "85%, 100%": { offsetDistance: "100%", opacity: 0 },
        },
        "@keyframes bdPulse": {
          "0%, 100%": { opacity: 0.35 },
          "50%": { opacity: 1 },
        },
      }}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="xMidYMin meet"
        width="100%"
        height="100%"
        style={{ display: "block" }}
      >
        {variant === "contours" && (
          <g fill="none">
            {contours.rings.map((d, i) => (
              <path key={i} d={d} stroke={p} strokeOpacity={a * (0.5 + (i % 9) / 12)} strokeWidth={1.2} />
            ))}
            <polyline
              points={contours.descent.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}
              stroke={s}
              strokeOpacity={a * 2.2}
              strokeWidth={1.6}
              strokeDasharray="2 5"
            />
            {contours.descent.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === contours.descent.length - 1 ? 6 : 3.5} fill={s} fillOpacity={a * 2.2} />
            ))}
            {/* Um iterado percorre a descida até o mínimo */}
            <circle
              className="bd-anim"
              r={6}
              fill={s}
              fillOpacity={0.6}
              style={{
                offsetPath: `path("M${contours.descent.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" L")}")`,
                offsetRotate: "0deg",
                animation: "bdRoll 8s cubic-bezier(0.23, 1, 0.32, 1) infinite",
              }}
            />
          </g>
        )}

        {variant === "network" && (
          <g>
            {network.edges.map(([i, j], k) => (
              <line key={k} x1={network.pts[i][0]} y1={network.pts[i][1]} x2={network.pts[j][0]} y2={network.pts[j][1]} stroke={p} strokeOpacity={a} />
            ))}
            {network.pts.map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 7 === 0 ? 5 : 3}
                fill={i % 7 === 0 ? s : p}
                fillOpacity={a * 2}
                className={i % 7 === 0 ? "bd-anim" : undefined}
                style={i % 7 === 0 ? { animation: `bdPulse 3.2s ease-in-out ${(i % 5) * 0.6}s infinite` } : undefined}
              />
            ))}
          </g>
        )}
      </svg>
    </Box>
  );
}

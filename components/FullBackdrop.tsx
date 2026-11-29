"use client";

import { useId } from "react";
import { Box, useTheme } from "@mui/material";
import { seeded } from "@/lib/useLoopClock";

/**
 * Fundos que cobrem a seção inteira, com padrões SVG que se repetem em
 * escala real (sem esticar, qualquer altura). Mais fortes nas laterais e
 * esmaecidos no centro, onde fica o conteúdo.
 */
export type FullBackdropVariant = "timetable";

/* ------------------------------------------------------------------ */
/* Grade de atribuição (docentes × horários), como na dissertação      */
/* ------------------------------------------------------------------ */

const TT = { cols: 9, rows: 12, w: 60, h: 26, gap: 8 };
const TT_W = TT.cols * (TT.w + TT.gap);
const TT_H = TT.rows * (TT.h + TT.gap);

const timetable = (() => {
  const rand = seeded(17);
  const cells: { x: number; y: number; w: number; kind: 0 | 1 | 2 }[] = [];
  for (let r = 0; r < TT.rows; r++) {
    let c = 0;
    while (c < TT.cols) {
      const u = rand();
      // Algumas atribuições ocupam dois horários seguidos
      const span = u < 0.12 && c < TT.cols - 1 ? 2 : 1;
      const kind: 0 | 1 | 2 = u < 0.3 ? 1 : u > 0.94 ? 2 : 0;
      cells.push({
        x: c * (TT.w + TT.gap),
        y: r * (TT.h + TT.gap),
        w: span * TT.w + (span - 1) * TT.gap,
        kind: span === 2 ? 1 : kind,
      });
      c += span;
    }
  }
  return cells;
})();

export default function FullBackdrop({ variant }: { variant: FullBackdropVariant }) {
  const theme = useTheme();
  const id = useId().replace(/:/g, "");
  const dark = theme.palette.mode === "dark";
  const p = theme.palette.primary.main;
  const s = theme.palette.secondary.main;
  const a = dark ? 0.1 : 0.08;

  // Laterais visíveis, centro bem suave; bordas superior/inferior esmaecidas
  const mask = [
    "linear-gradient(90deg, #000 0%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0.18) 42%, rgba(0,0,0,0.18) 58%, rgba(0,0,0,0.55) 78%, #000 100%)",
    "linear-gradient(transparent, #000 10%, #000 90%, transparent)",
  ].join(", ");

  return (
    <Box
      aria-hidden="true"
      sx={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          maskImage: mask,
          WebkitMaskImage: mask,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        <svg width="100%" height="100%" style={{ display: "block" }}>
          <defs>
            {variant === "timetable" && (
              <pattern id={`tt-${id}`} width={TT_W} height={TT_H} patternUnits="userSpaceOnUse">
                {timetable.map((c, i) => (
                  <rect
                    key={i}
                    x={c.x}
                    y={c.y}
                    width={c.w}
                    height={TT.h}
                    rx={4}
                    fill={c.kind === 0 ? "none" : c.kind === 1 ? p : s}
                    fillOpacity={c.kind === 1 ? a * 1.5 : a * 2.2}
                    stroke={c.kind === 2 ? s : p}
                    strokeOpacity={c.kind === 0 ? a * 1.4 : a * 2}
                  />
                ))}
              </pattern>
            )}
          </defs>
          <rect
            width="100%"
            height="100%"
            fill={`url(#tt-${id})`}
          />
        </svg>
      </Box>

    </Box>
  );
}

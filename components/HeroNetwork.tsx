"use client";

import { useEffect, useRef } from "react";
import { Box, useTheme } from "@mui/material";
import { useReducedMotion } from "framer-motion";
import { seeded } from "@/lib/useLoopClock";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  glow: number; // 0..1, suavizado: acende perto do cursor
}

const LINK_DIST = 130;
const CURSOR_DIST = 160;

/**
 * Rede complexa ao fundo do hero: nós derivando devagar, arestas entre
 * vizinhos próximos, e o cursor "acende" a vizinhança. Puramente decorativa:
 * aria-hidden, pausa fora da tela, e quadro estático com reduced motion.
 */
export default function HeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const reduce = useReducedMotion();
  const color = theme.palette.primary.main;
  const accent = theme.palette.secondary.main;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rand = seeded(7);
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let visible = true;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Densidade proporcional à área, com teto para telas grandes
      const count = Math.min(70, Math.round((width * height) / 14000));
      nodes = Array.from({ length: count }, () => ({
        x: rand() * width,
        y: rand() * height,
        vx: (rand() - 0.5) * 0.18,
        vy: (rand() - 0.5) * 0.18,
        r: 1.2 + rand() * 1.8,
        glow: 0,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DIST * LINK_DIST) continue;
          const k = 1 - Math.sqrt(d2) / LINK_DIST;
          const g = Math.max(a.glow, b.glow);
          ctx.strokeStyle = g > 0.05 ? accent : color;
          ctx.globalAlpha = k * (0.18 + g * 0.5);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      for (const n of nodes) {
        ctx.globalAlpha = 0.45 + n.glow * 0.55;
        ctx.fillStyle = n.glow > 0.05 ? accent : color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + n.glow * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const target = d < CURSOR_DIST ? 1 - d / CURSOR_DIST : 0;
        // Interpolação exponencial: acende/apaga com inércia, sem salto
        n.glow += (target - n.glow) * 0.08;
        // Leve atração ao cursor
        if (d < CURSOR_DIST && d > 1) {
          n.x += (dx / d) * target * 0.25;
          n.y += (dy / d) * target * 0.25;
        }
      }
    };

    const loop = () => {
      if (visible) {
        step();
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    build();
    draw();
    if (!reduce) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const host = canvas.parentElement;
    host?.addEventListener("pointermove", onMove, { passive: true });
    host?.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host?.removeEventListener("pointermove", onMove);
      host?.removeEventListener("pointerleave", onLeave);
    };
  }, [color, accent, reduce]);

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        // Some nas bordas e fica mais fraco atrás do texto
        maskImage:
          "radial-gradient(ellipse 80% 70% at 70% 40%, #000 30%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 70% at 70% 40%, #000 30%, transparent 100%)",
        opacity: 0.8,
      }}
    />
  );
}

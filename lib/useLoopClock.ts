"use client";

import { RefObject, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface LoopClockOptions {
  /** Duração de um ciclo completo, em ms. */
  cycle: number;
  /** Quantização do tempo (ms). Só re-renderiza quando o valor quantizado muda. */
  tick?: number;
  /** Tempo exibido de forma estática quando o usuário prefere menos movimento. */
  staticAt: number;
}

/**
 * Relógio em loop para as simulações. Só avança enquanto o elemento está
 * visível (rAF já pausa com a aba oculta). Com reduced motion, fica parado
 * num quadro representativo.
 */
export function useLoopClock(
  ref: RefObject<Element | null>,
  { cycle, tick = 16, staticAt }: LoopClockOptions,
) {
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: "-10% 0px" });
  const elapsed = useRef(0);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (reduce) {
      setT(staticAt);
      return;
    }
    if (!inView) return;

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      // O timestamp do rAF marca o início do quadro e pode ser *anterior* ao
      // performance.now() lido antes: sem o piso em 0, o primeiro dt sai
      // negativo e o tempo fica < 0 (índices -1 nas simulações).
      // O teto limita o salto ao voltar de uma aba oculta.
      const dt = Math.min(Math.max(now - last, 0), 50);
      last = now;
      elapsed.current = (elapsed.current + dt) % cycle;
      const q = Math.floor(elapsed.current / tick) * tick;
      setT((prev) => (prev === q ? prev : q));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, cycle, tick, staticAt]);

  const restart = () => {
    elapsed.current = 0;
    setT(0);
  };

  return { t, restart, reduce: !!reduce };
}

/** PRNG determinístico (mulberry32): simulações iguais a cada visita. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let r = Math.imul(a ^ (a >>> 15), 1 | a);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** ease-out forte, o mesmo cubic-bezier(0.23, 1, 0.32, 1) aproximado por potência. */
export const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 4);

"use client";

import { ReactNode } from "react";
import { Box, SxProps, Theme } from "@mui/material";
import { motion, useReducedMotion, Variants } from "framer-motion";

/**
 * Curvas de easing personalizadas (as nativas do CSS são fracas demais).
 * - easeOut: entradas e feedback — começa rápido, responde na hora.
 * - easeInOut: elementos que se movem já na tela.
 */
type Bezier = [number, number, number, number];
export const EASE_OUT: Bezier = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: Bezier = [0.77, 0, 0.175, 1];
export const CSS_EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

/**
 * Hover só em dispositivos com ponteiro fino. Em touch, o "hover" dispara
 * no toque e fica preso.
 */
export const HOVER = "@media (hover: hover) and (pointer: fine)";

/** Feedback de clique para qualquer elemento pressionável. */
export const pressable = {
  transition: `transform 160ms ${CSS_EASE_OUT}`,
  "&:active": { transform: "scale(0.97)" },
};

/**
 * framer-motion 13 anima `x`/`y` na main thread. Usar a string `transform`
 * mantém a animação no compositor, mesmo com a página carregando.
 */
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, transform: "translateY(12px)" },
  show: {
    opacity: 1,
    transform: "translateY(0px)",
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

// Com reduced motion: só opacidade, sem deslocamento.
const itemReduced: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
};

interface RevealProps {
  children: ReactNode;
  sx?: SxProps<Theme>;
}

/** Container que dispara a entrada em cascata dos <RevealItem> filhos, uma vez. */
export function RevealGroup({ children, sx }: RevealProps) {
  return (
    <Box
      component={motion.div}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      sx={sx}
    >
      {children}
    </Box>
  );
}

export function RevealItem({ children, sx }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <Box component={motion.div} variants={reduce ? itemReduced : item} sx={sx}>
      {children}
    </Box>
  );
}

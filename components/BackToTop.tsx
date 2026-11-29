"use client";

import { useState, useEffect } from "react";
import { Box, Fab, useTheme } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/data";
import { EASE_OUT } from "@/lib/motion";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const theme = useTheme();
  const { language } = useLanguage();
  const reduce = useReducedMotion();

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  // Nunca surge de scale(0): parte de 0.9 com opacidade. Saída mais rápida que a entrada.
  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, transform: "translateY(8px) scale(0.9)" };

  return (
    <AnimatePresence>
      {isVisible && (
        <Box
          component={motion.div}
          initial={hidden}
          animate={{
            opacity: 1,
            transform: "translateY(0px) scale(1)",
            transition: { duration: 0.25, ease: EASE_OUT },
          }}
          exit={{ ...hidden, transition: { duration: 0.15, ease: EASE_OUT } }}
          sx={{
            position: "fixed",
            bottom: "max(24px, env(safe-area-inset-bottom))",
            right: 24,
            zIndex: theme.zIndex.speedDial,
          }}
        >
          <Fab
            color="primary"
            size="small"
            aria-label={translations[language].backToTop}
            onClick={scrollToTop}
          >
            <KeyboardArrowUpIcon />
          </Fab>
        </Box>
      )}
    </AnimatePresence>
  );
}

"use client";

import NextLink from "next/link";
import { Box, Link, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import type { NoteMeta } from "@/lib/notes";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode, sourceSerif } from "@/lib/theme";
import { EASE_OUT } from "@/lib/motion";

/** "2026-11-28" → "28 nov 2026". Manual para servidor e navegador baterem. */
export function formatNoteDate(iso: string, months: string[]) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[(m || 1) - 1]} ${y}`;
}

/** Lista de resumos no formato de referência: data na margem, título em serifa. */
export default function NoteList({ notes }: { notes: NoteMeta[] }) {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const t = translations[language].notes;
  const serif = sourceSerif.style.fontFamily;

  return (
    <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0 }}>
      {notes.map((note) => (
        <Box
          key={note.slug}
          component={motion.li}
          initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(12px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "112px minmax(0, 1fr)" },
            columnGap: { sm: 3, md: 4 },
            rowGap: 0.5,
            py: { xs: 3, md: 3.5 },
            borderTop: 1,
            borderColor: "divider",
          }}
        >
          <Box component="time" dateTime={note.date} sx={{ pt: { sm: 0.5 } }}>
            <Typography sx={{ fontFamily: firaCode.style.fontFamily, fontSize: "0.8125rem", color: "primary.main" }}>
              {formatNoteDate(note.date, t.months)}
            </Typography>
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h3" sx={{ mb: 0.75 }}>
              <Link
                component={NextLink}
                href={`/notas/${note.slug}`}
                underline="hover"
                color="text.primary"
                sx={{
                  fontFamily: serif,
                  fontWeight: 600,
                  fontSize: { xs: "1.1875rem", md: "1.3125rem" },
                  lineHeight: 1.3,
                  textUnderlineOffset: "4px",
                  textDecorationColor: (th) => th.palette.primary.main,
                  textWrap: "balance",
                }}
              >
                {note.title}
              </Link>
            </Typography>
            {note.summary && (
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, maxWidth: "70ch", textWrap: "pretty" }}>
                {note.summary}
              </Typography>
            )}
            <Typography
              sx={{ fontFamily: firaCode.style.fontFamily, fontSize: "0.75rem", color: "text.secondary", mt: 1 }}
            >
              {[`${note.readingMinutes} ${t.minRead}`, ...note.tags].join(" / ")}
              {note.draft && (
                <Box component="span" sx={{ color: "warning.main", ml: 1.5 }}>
                  {t.draft}
                </Box>
              )}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

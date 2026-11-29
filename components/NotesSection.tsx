"use client";

import NextLink from "next/link";
import { Box, Button, Container, Typography } from "@mui/material";
import type { NoteMeta } from "@/lib/notes";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { RevealGroup, RevealItem } from "@/lib/motion";
import NoteList from "./NoteList";

/** Os resumos mais recentes na página inicial, com link para a lista completa. */
export default function NotesSection({ notes, total }: { notes: NoteMeta[]; total: number }) {
  const { language } = useLanguage();
  const t = translations[language].notes;

  return (
    <Box
      component="section"
      id="notes"
      aria-labelledby="notes-heading"
      // Continua a parte escrita de Publicações: mesmo fundo, separada por um filete
      sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.default", borderTop: 1, borderColor: "divider" }}
    >
      <Container maxWidth="lg">
        <RevealGroup>
          <RevealItem>
            <Typography
              id="notes-heading"
              variant="h2"
              component="h2"
              sx={{ textAlign: "center", mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}
            >
              {t.title}
            </Typography>
          </RevealItem>
          <RevealItem>
            <Typography
              variant="body1"
              sx={{ textAlign: "center", color: "text.secondary", mb: 6, maxWidth: 600, mx: "auto", textWrap: "balance" }}
            >
              {t.subtitle}
            </Typography>
          </RevealItem>
        </RevealGroup>

        <Box sx={{ maxWidth: 960, mx: "auto" }}>
          <NoteList notes={notes} />
          {total > notes.length && (
            <Box sx={{ borderTop: 1, borderColor: "divider", pt: 3 }}>
              <Button component={NextLink} href="/notas" variant="outlined">
                {t.seeAll} ({total})
              </Button>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}

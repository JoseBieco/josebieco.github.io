"use client";

import NextLink from "next/link";
import { Box, Container, Link, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import NoteList, { formatNoteDate } from "@/components/NoteList";
import type { Note, NoteMeta } from "@/lib/notes";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode, sourceSerif } from "@/lib/theme";

function Breadcrumb({ href, label }: { href: string; label: string }) {
  return (
    <Link
      component={NextLink}
      href={href}
      underline="hover"
      sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, fontSize: "0.875rem", fontWeight: 500, mb: 4 }}
    >
      <ArrowBackIcon sx={{ fontSize: "1rem" }} />
      {label}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* /notas                                                              */
/* ------------------------------------------------------------------ */

export function NotesIndexPage({ notes }: { notes: NoteMeta[] }) {
  const { language } = useLanguage();
  const t = translations[language].notes;

  return (
    <>
      <Header />
      <Box component="main" sx={{ py: { xs: 6, md: 10 }, minHeight: "70vh" }}>
        <Container maxWidth="md">
          <Breadcrumb href="/" label={t.home} />
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: "2.25rem", md: "3rem" }, mb: 2 }}>
            {t.title}
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 6, maxWidth: "60ch" }}>{t.subtitle}</Typography>
          {notes.length ? (
            <NoteList notes={notes} />
          ) : (
            <Typography sx={{ color: "text.secondary", borderTop: 1, borderColor: "divider", pt: 3 }}>{t.empty}</Typography>
          )}
        </Container>
      </Box>
      <Footer />
      <BackToTop />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* /notas/[slug]                                                       */
/* ------------------------------------------------------------------ */

export function NoteArticlePage({ note }: { note: Note }) {
  const { language } = useLanguage();
  const t = translations[language].notes;
  const serif = sourceSerif.style.fontFamily;
  const mono = firaCode.style.fontFamily;

  return (
    <>
      <Header />
      <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="md">
          <Breadcrumb href="/notas" label={t.back} />

          <Box component="article" lang={note.lang}>
            <Box component="header" sx={{ mb: 5, pb: 4, borderBottom: 1, borderColor: "divider" }}>
              <Typography sx={{ fontFamily: mono, fontSize: "0.8125rem", color: "primary.main", mb: 2 }}>
                <time dateTime={note.date}>{formatNoteDate(note.date, t.months)}</time>
                {` / ${note.readingMinutes} ${t.minRead}`}
                {note.draft && (
                  <Box component="span" sx={{ color: "warning.main", ml: 1.5 }}>
                    {t.draft}
                  </Box>
                )}
              </Typography>
              <Typography
                component="h1"
                sx={{
                  fontFamily: serif,
                  fontWeight: 600,
                  fontSize: { xs: "2rem", md: "2.75rem" },
                  lineHeight: 1.15,
                  letterSpacing: "-0.01em",
                  mb: 2,
                  textWrap: "balance",
                }}
              >
                {note.title}
              </Typography>
              {note.summary && (
                <Typography sx={{ fontFamily: serif, fontSize: "1.1875rem", color: "text.secondary", lineHeight: 1.6 }}>
                  {note.summary}
                </Typography>
              )}
              {note.tags.length > 0 && (
                <Typography sx={{ fontFamily: mono, fontSize: "0.75rem", color: "text.secondary", mt: 2 }}>
                  {note.tags.join(" / ")}
                </Typography>
              )}
            </Box>

            {/* HTML gerado no build a partir do Markdown do próprio autor */}
            <Box
              className="note-body"
              dangerouslySetInnerHTML={{ __html: note.html }}
              sx={(th) => ({
                fontFamily: serif,
                fontSize: { xs: "1.0625rem", md: "1.125rem" },
                lineHeight: 1.8,
                color: th.palette.text.primary,
                maxWidth: "68ch",
                "& > * + *": { mt: 2.5 },
                "& h2, & h3, & h4": {
                  fontFamily: th.typography.fontFamily,
                  fontWeight: 600,
                  lineHeight: 1.3,
                  mt: 6,
                  mb: -1,
                  scrollMarginTop: "88px",
                },
                "& h2": { fontSize: "1.5rem" },
                "& h3": { fontSize: "1.25rem" },
                "& p, & li": { textWrap: "pretty" },
                "& a": {
                  color: th.palette.primary.main,
                  textUnderlineOffset: "3px",
                },
                "& ul, & ol": { pl: 3 },
                "& li + li": { mt: 1 },
                "& blockquote": {
                  m: 0,
                  pl: 3,
                  borderLeft: `3px solid ${th.palette.primary.main}`,
                  color: th.palette.text.secondary,
                  fontStyle: "italic",
                },
                "& code": {
                  fontFamily: mono,
                  fontSize: "0.85em",
                  px: 0.75,
                  py: 0.25,
                  borderRadius: 1,
                  bgcolor: th.palette.action.hover,
                },
                "& pre": {
                  fontFamily: mono,
                  fontSize: "0.875rem",
                  lineHeight: 1.6,
                  p: 2.5,
                  borderRadius: 2,
                  overflowX: "auto",
                  bgcolor: th.palette.mode === "dark" ? "#0B1220" : "#F1F5F9",
                  border: `1px solid ${th.palette.divider}`,
                  "& code": { p: 0, bgcolor: "transparent", fontSize: "inherit" },
                },
                "& table": {
                  borderCollapse: "collapse",
                  width: "100%",
                  fontFamily: th.typography.fontFamily,
                  fontSize: "0.9375rem",
                  display: "block",
                  overflowX: "auto",
                },
                "& th, & td": { borderBottom: `1px solid ${th.palette.divider}`, py: 1, pr: 3, textAlign: "left" },
                "& th": { fontWeight: 600 },
                "& img": { maxWidth: "100%", height: "auto", borderRadius: 2, display: "block" },
                // ![alt](img.png "Figura 1. Legenda") vira figura com legenda
                "& figure": { mx: 0, my: 4 },
                "& figure img": { border: `1px solid ${th.palette.divider}`, mx: "auto" },
                "& figcaption": {
                  mt: 1.5,
                  fontSize: "0.9375rem",
                  lineHeight: 1.5,
                  color: th.palette.text.secondary,
                  textAlign: "center",
                },
                "& hr": { border: 0, borderTop: `1px solid ${th.palette.divider}`, my: 5 },
                // Fórmulas em bloco rolam na horizontal em telas estreitas
                "& .katex-display": { overflowX: "auto", overflowY: "hidden", py: 1 },
                "& .katex": { fontSize: "1.05em" },
              })}
            />

            <Typography variant="body2" sx={{ color: "text.secondary", mt: 8, pt: 3, borderTop: 1, borderColor: "divider" }}>
              {t.sourceNote}
            </Typography>
          </Box>
        </Container>
      </Box>
      <Footer />
      <BackToTop />
    </>
  );
}

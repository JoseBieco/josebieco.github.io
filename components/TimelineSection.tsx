"use client";

import { useMemo, useRef, useState } from "react";
import { Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import Image from "next/image";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { translations, TimelineEntry } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode } from "@/lib/theme";
import { CSS_EASE_OUT, EASE_OUT, HOVER, RevealGroup, RevealItem } from "@/lib/motion";
import FullBackdrop from "@/components/FullBackdrop";

type Filter = "all" | "academic" | "professional";

const MONTHS: Record<string, number> = {
  jan: 0, fev: 1, feb: 1, mar: 2, abr: 3, apr: 3, mai: 4, may: 4, jun: 5,
  jul: 6, ago: 7, aug: 7, set: 8, sep: 8, out: 9, oct: 9, nov: 10, dez: 11, dec: 11,
};

const isOngoing = (end: string) => /Presente|Present/i.test(end);

/** "Nov 2026" → índice absoluto de meses; "Presente" → mês atual. */
function toMonth(label: string) {
  if (isOngoing(label)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [m, y] = label.trim().split(/\s+/);
  return Number(y) * 12 + (MONTHS[m.slice(0, 3).toLowerCase()] ?? 0);
}

function formatDuration(
  entry: TimelineEntry,
  u: { year: string; years: string; month: string; months: string; and: string },
) {
  const total = Math.max(toMonth(entry.endDate) - toMonth(entry.startDate) + 1, 1);
  const y = Math.floor(total / 12);
  const m = total % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} ${y === 1 ? u.year : u.years}`);
  if (m) parts.push(`${m} ${m === 1 ? u.month : u.months}`);
  return parts.join(u.and ? ` ${u.and} ` : " ");
}

/* ------------------------------------------------------------------ */
/* Filtro segmentado com indicador deslizante                          */
/* ------------------------------------------------------------------ */

function FilterControl({
  value,
  onChange,
  options,
  label,
}: {
  value: Filter;
  onChange: (f: Filter) => void;
  options: { value: Filter; label: string; count: number }[];
  label: string;
}) {
  const reduce = useReducedMotion();
  return (
    <Box
      role="radiogroup"
      aria-label={label}
      sx={{
        display: "inline-flex",
        p: 0.5,
        gap: 0.5,
        borderRadius: 999,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Box
            key={opt.value}
            component="button"
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            sx={{
              all: "unset",
              position: "relative",
              cursor: "pointer",
              px: { xs: 1.5, sm: 2 },
              py: 0.75,
              borderRadius: 999,
              fontFamily: firaCode.style.fontFamily,
              fontSize: "0.8125rem",
              color: active ? "primary.contrastText" : "text.secondary",
              transition: `color 200ms ease, transform 160ms ${CSS_EASE_OUT}`,
              "&:active": { transform: "scale(0.97)" },
              "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: 2 },
              [HOVER]: { "&:hover": { color: active ? "primary.contrastText" : "text.primary" } },
            }}
          >
            {active && (
              <Box
                component={motion.span}
                layoutId="timeline-filter"
                transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0.1 }}
                sx={{ position: "absolute", inset: 0, borderRadius: 999, bgcolor: "primary.main" }}
              />
            )}
            <Box component="span" sx={{ position: "relative" }}>
              {opt.label}{" "}
              <Box component="span" sx={{ opacity: 0.7 }}>
                {opt.count}
              </Box>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* Item da linha do tempo                                              */
/* ------------------------------------------------------------------ */

interface ItemProps {
  entry: TimelineEntry;
  side: "left" | "right";
  duration: string;
  ongoingLabel: string;
  yearMarker?: string;
}

function TimelineRow({ entry, side, duration, ongoingLabel, yearMarker }: ItemProps) {
  const reduce = useReducedMotion();
  const ongoing = isOngoing(entry.endDate);
  const fromX = side === "left" ? -16 : 16;

  const node = (
    <Box
      sx={{
        position: "relative",
        width: { xs: 44, md: 52 },
        height: { xs: 44, md: 52 },
        borderRadius: "50%",
        bgcolor: "#fff",
        border: 2,
        borderColor: ongoing ? "primary.main" : "divider",
        overflow: "hidden",
        zIndex: 1,
        boxShadow: (t) => `0 0 0 5px ${t.palette.background.default}`,
      }}
    >
      <Image
        src={entry.logo}
        alt={`Logo de ${entry.institution}`}
        fill
        sizes="52px"
        style={{ objectFit: "contain", padding: 6 }}
      />
    </Box>
  );

  const dateBlock = (align: "left" | "right") => (
    <Box sx={{ textAlign: align }}>
      <Typography
        component="p"
        sx={{
          fontFamily: firaCode.style.fontFamily,
          fontSize: { xs: "0.8125rem", md: "0.9375rem" },
          color: "primary.main",
          fontWeight: 500,
        }}
      >
        {entry.startDate} — {entry.endDate}
      </Typography>
      <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: firaCode.style.fontFamily }}>
        {duration}
      </Typography>
    </Box>
  );

  const card = (
    <Box
      sx={{
        position: "relative",
        p: { xs: 2, md: 2.5 },
        borderRadius: 2,
        border: 1,
        borderColor: ongoing ? "primary.main" : "divider",
        bgcolor: "background.paper",
        transition: `border-color 200ms ease, transform 250ms ${CSS_EASE_OUT}, box-shadow 250ms ${CSS_EASE_OUT}`,
        [HOVER]: {
          "&:hover": {
            borderColor: "primary.main",
            transform: "translateY(-2px)",
            boxShadow: (t) =>
              `0 10px 24px ${t.palette.mode === "dark" ? "rgba(0,0,0,0.35)" : "rgba(15,23,42,0.08)"}`,
          },
        },
      }}
    >
      {/* No mobile a data fica dentro do card */}
      <Box sx={{ display: { xs: "block", md: "none" }, mb: 1 }}>{dateBlock("left")}</Box>

      {ongoing && (
        <Box
          component="span"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            mb: 1,
            px: 1,
            py: 0.25,
            borderRadius: 999,
            fontSize: "0.7rem",
            fontFamily: firaCode.style.fontFamily,
            color: "primary.main",
            bgcolor: (t) => `${t.palette.primary.main}1A`,
            "&::before": {
              content: '""',
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: "primary.main",
              animation: "ongoingPulse 2s ease-in-out infinite",
            },
            "@keyframes ongoingPulse": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.35 } },
            "@media (prefers-reduced-motion: reduce)": { "&::before": { animation: "none" } },
          }}
        >
          {ongoingLabel}
        </Box>
      )}

      <Typography variant="h3" component="h3" sx={{ fontSize: { xs: "1rem", md: "1.0625rem" }, mb: 0.5, textWrap: "balance" }}>
        {entry.role}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5, fontWeight: 500 }}>
        {entry.institution}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, textWrap: "pretty" }}>
        {entry.description}
      </Typography>

      {entry.tags && (
        <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 0.75, mt: 2 }}>
          {entry.tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              variant="outlined"
              sx={{ fontFamily: firaCode.style.fontFamily, fontSize: "0.65rem", height: 22 }}
            />
          ))}
        </Stack>
      )}

      {entry.link && (
        <Button
          href={entry.link.url}
          target="_blank"
          rel="noopener noreferrer"
          size="small"
          endIcon={<OpenInNewIcon sx={{ fontSize: "0.9rem !important" }} />}
          sx={{ mt: 1.5, px: 0, minWidth: 0 }}
        >
          {entry.link.label}
        </Button>
      )}
    </Box>
  );

  return (
    <Box component="li" sx={{ listStyle: "none", position: "relative" }}>
      {yearMarker && (
        <Box
          sx={{
            display: "flex",
            justifyContent: { xs: "flex-start", md: "center" },
            pl: { xs: "2px", md: 0 },
            mb: 2,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Box
            component="span"
            sx={{
              px: 1.25,
              py: 0.25,
              borderRadius: 999,
              fontFamily: firaCode.style.fontFamily,
              fontSize: "0.75rem",
              color: "text.secondary",
              bgcolor: "background.default",
              border: 1,
              borderColor: "divider",
            }}
          >
            {yearMarker}
          </Box>
        </Box>
      )}

      <Box
        component={motion.div}
        initial={reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${fromX}px)` }}
        whileInView={{ opacity: 1, transform: "translateX(0px)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "44px 1fr", md: "1fr 52px 1fr" },
          columnGap: { xs: 2, md: 4 },
          alignItems: "start",
          pb: { xs: 4, md: 5 },
        }}
      >
        {/* Coluna esquerda (desktop) */}
        <Box sx={{ display: { xs: "none", md: "block" }, pt: side === "left" ? 0 : 1.5 }}>
          {side === "left" ? card : dateBlock("right")}
        </Box>
        {/* Nó na linha central */}
        <Box sx={{ gridColumn: { xs: 1, md: 2 }, gridRow: 1 }}>{node}</Box>
        {/* Coluna direita (desktop) / conteúdo (mobile) */}
        <Box sx={{ display: { xs: "none", md: "block" }, pt: side === "right" ? 0 : 1.5 }}>
          {side === "right" ? card : dateBlock("left")}
        </Box>
        <Box sx={{ display: { xs: "block", md: "none" }, gridColumn: 2, gridRow: 1 }}>{card}</Box>
      </Box>
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* Seção                                                               */
/* ------------------------------------------------------------------ */

export default function TimelineSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  // A linha central "enche" conforme o visitante rola pela trajetória
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 70%"] });

  const data = translations[language].timeline;

  const sorted = useMemo(
    () => [...data.entries].sort((a, b) => toMonth(b.startDate) - toMonth(a.startDate)),
    [data.entries],
  );
  const visible = filter === "all" ? sorted : sorted.filter((e) => e.type === filter);

  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: data.all, count: sorted.length },
    { value: "academic", label: data.academic, count: sorted.filter((e) => e.type === "academic").length },
    { value: "professional", label: data.professional, count: sorted.filter((e) => e.type === "professional").length },
  ];

  return (
    <Box
      component="section"
      id="timeline"
      aria-labelledby="timeline-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <FullBackdrop variant="timetable" />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <RevealGroup>
          <RevealItem>
            <Typography
              id="timeline-heading"
              variant="h2"
              component="h2"
              sx={{ textAlign: "center", mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}
            >
              {data.title}
            </Typography>
          </RevealItem>
          <RevealItem>
            <Typography
              variant="body1"
              sx={{ textAlign: "center", color: "text.secondary", mb: 4, maxWidth: 600, mx: "auto" }}
            >
              {data.subtitle}
            </Typography>
          </RevealItem>
          <RevealItem sx={{ display: "flex", justifyContent: "center", mb: { xs: 5, md: 7 } }}>
            <FilterControl value={filter} onChange={setFilter} options={options} label={data.filterLabel} />
          </RevealItem>
        </RevealGroup>

        {/* Legenda dos lados no desktop, quando mostra tudo */}
        {filter === "all" && (
          <Box
            aria-hidden="true"
            sx={{
              display: { xs: "none", md: "grid" },
              gridTemplateColumns: "1fr 52px 1fr",
              columnGap: 4,
              mb: 3,
              fontFamily: firaCode.style.fontFamily,
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "text.secondary",
            }}
          >
            <Box sx={{ textAlign: "right" }}>{data.academic}</Box>
            <span />
            <Box>{data.professional}</Box>
          </Box>
        )}

        <Box ref={listRef} sx={{ position: "relative", maxWidth: 1000, mx: "auto" }}>
          {/* Linha central: trilho + preenchimento ligado à rolagem */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: { xs: 21, md: "50%" },
              width: 2,
              ml: { md: "-1px" },
              bgcolor: "divider",
              borderRadius: 1,
            }}
          >
            <Box
              component={motion.div}
              style={{ scaleY: reduce ? 1 : scrollYProgress }}
              sx={{
                position: "absolute",
                inset: 0,
                transformOrigin: "top",
                borderRadius: 1,
                background: (t) => `linear-gradient(${t.palette.primary.main}, ${t.palette.secondary.main})`,
              }}
            />
          </Box>

          <AnimatePresence mode="wait" initial={false}>
            <Box
              key={filter}
              component={motion.ol}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
              sx={{ p: 0, m: 0 }}
            >
              {visible.map((entry, i) => {
                const year = entry.startDate.split(" ").pop();
                const prevYear = i > 0 ? visible[i - 1].startDate.split(" ").pop() : undefined;
                const side: "left" | "right" =
                  filter === "all"
                    ? entry.type === "academic"
                      ? "left"
                      : "right"
                    : i % 2 === 0
                      ? "left"
                      : "right";
                return (
                  <TimelineRow
                    key={entry.id}
                    entry={entry}
                    side={side}
                    duration={formatDuration(entry, data.units)}
                    ongoingLabel={data.ongoing}
                    yearMarker={year !== prevYear ? year : undefined}
                  />
                );
              })}
            </Box>
          </AnimatePresence>
        </Box>
      </Container>
    </Box>
  );
}

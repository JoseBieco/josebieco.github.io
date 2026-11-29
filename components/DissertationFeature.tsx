"use client";

import { useState } from "react";
import { Box, Button, Link, Typography } from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { Dissertation } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { sourceSerif } from "@/lib/theme";

/**
 * A dissertação tratada como documento acadêmico: folha de rosto com título
 * em serifa, resumo e palavras-chave no formato de tese, e a captura de tela
 * como figura com legenda.
 */
export default function DissertationFeature({ data }: { data: Dissertation }) {
  const [expanded, setExpanded] = useState(false);
  const { language } = useLanguage();
  const serif = sourceSerif.style.fontFamily;

  return (
    <Box
      component="article"
      aria-labelledby="dissertation-title"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 7fr) minmax(0, 5fr)" },
        gap: { xs: 4, md: 6 },
        p: { xs: 3, sm: 4, md: 6 },
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        // Lombada: um filete na cor de destaque, como a capa de uma tese
        boxShadow: (t) => `inset 4px 0 0 ${t.palette.primary.main}`,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
          {data.degree}
        </Typography>

        <Typography
          id="dissertation-title"
          component="h3"
          sx={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: { xs: "1.75rem", md: "2.25rem" },
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
            mb: 2,
            textWrap: "balance",
          }}
        >
          {data.title}
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary", mb: 4 }}>
          {data.advisorLabel}:{" "}
          <Link
            href={data.advisorUrl}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ fontWeight: 500 }}
          >
            {data.advisor}
          </Link>
        </Typography>

        <Box sx={{ borderTop: 1, borderColor: "divider", pt: 3 }}>
          <Typography
            component="h4"
            sx={{ fontFamily: serif, fontWeight: 600, fontSize: "1.0625rem", mb: 1 }}
          >
            {data.abstractLabel}
          </Typography>
          <Typography
            id="dissertation-abstract"
            sx={{
              fontFamily: serif,
              fontSize: "1.0625rem",
              lineHeight: 1.75,
              color: "text.secondary",
              maxWidth: "68ch",
              textWrap: "pretty",
              ...(expanded
                ? {}
                : {
                    display: "-webkit-box",
                    WebkitLineClamp: 5,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }),
            }}
          >
            {data.abstract}
          </Typography>
          <Button
            size="small"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls="dissertation-abstract"
            sx={{ px: 0, minWidth: 0, mt: 0.5 }}
          >
            {expanded
              ? language === "pt" ? "Mostrar menos" : "Show less"
              : language === "pt" ? "Ler resumo completo" : "Read full abstract"}
          </Button>

          <Typography sx={{ fontFamily: serif, fontSize: "0.9375rem", color: "text.secondary", mt: 2 }}>
            <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>
              {data.keywordsLabel}:
            </Box>{" "}
            {data.tags.join("; ")}.
          </Typography>
        </Box>

        <Button
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          disableElevation
          startIcon={<MenuBookIcon />}
          sx={{ mt: 4 }}
        >
          {data.readBtn}
        </Button>
      </Box>

      {/* Figura com legenda, no formato de um trabalho acadêmico */}
      <Box component="figure" sx={{ m: 0, alignSelf: "center", minWidth: 0 }}>
        <Box
          component="a"
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          sx={{
            display: "block",
            aspectRatio: "4 / 3",
            borderRadius: 2,
            overflow: "hidden",
            border: 1,
            borderColor: "divider",
            bgcolor: "#fff",
          }}
        >
          <Box
            component="img"
            src={data.image}
            alt=""
            loading="lazy"
            sx={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top", display: "block" }}
          />
        </Box>
        <Typography
          component="figcaption"
          sx={{ fontFamily: serif, fontSize: "0.875rem", color: "text.secondary", mt: 1.5, lineHeight: 1.5 }}
        >
          <Box component="span" sx={{ fontWeight: 600 }}>
            {language === "pt" ? "Figura 1." : "Figure 1."}
          </Box>{" "}
          {data.figureCaption}
        </Typography>
      </Box>
    </Box>
  );
}

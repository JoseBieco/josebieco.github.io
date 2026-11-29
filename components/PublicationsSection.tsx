"use client";

import { Box, Container, Link, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT, RevealGroup, RevealItem } from "@/lib/motion";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode, sourceSerif } from "@/lib/theme";
import DissertationFeature from "./DissertationFeature";

export default function PublicationsSection() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const data = translations[language].publications;
  const serif = sourceSerif.style.fontFamily;

  return (
    <Box
      component="section"
      id="publications"
      aria-labelledby="publications-heading"
      sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.default" }}
    >
      <Container maxWidth="lg">
        <RevealGroup>
          <RevealItem>
            <Typography
              id="publications-heading"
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
              sx={{ textAlign: "center", color: "text.secondary", mb: 6, maxWidth: 600, mx: "auto", textWrap: "balance" }}
            >
              {data.subtitle}
            </Typography>
          </RevealItem>
          <RevealItem>
            <DissertationFeature data={data.dissertation} />
          </RevealItem>
        </RevealGroup>

        {/* Artigos como lista de referências: ano na margem, título em serifa,
            evento em itálico (como numa citação) e a figura do artigo ao lado */}
        <Box sx={{ maxWidth: 960, mx: "auto", mt: { xs: 8, md: 10 } }}>
          <Typography
            component="h3"
            sx={{ fontFamily: serif, fontWeight: 600, fontSize: { xs: "1.5rem", md: "1.75rem" }, mb: 1 }}
          >
            {data.papersTitle}
          </Typography>

          <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0 }}>
            {data.entries.map((pub, i) => {
              const showYear = i === 0 || data.entries[i - 1].year !== pub.year;
              return (
                <Box
                  key={pub.id}
                  component={motion.li}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(12px)" }}
                  whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "64px minmax(0, 1fr) 148px" },
                    columnGap: { sm: 3, md: 4 },
                    rowGap: 1,
                    py: { xs: 3, md: 4 },
                    borderTop: 1,
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    aria-hidden={!showYear}
                    sx={{
                      fontFamily: firaCode.style.fontFamily,
                      fontSize: "0.875rem",
                      color: "primary.main",
                      pt: { sm: 0.5 },
                      visibility: showYear ? "visible" : "hidden",
                      display: { xs: showYear ? "block" : "none", sm: "block" },
                    }}
                  >
                    {pub.year}
                  </Typography>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography component="h4" sx={{ mb: 0.75 }}>
                      <Link
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        color="text.primary"
                        sx={{
                          fontFamily: serif,
                          fontWeight: 600,
                          fontSize: { xs: "1.1875rem", md: "1.3125rem" },
                          lineHeight: 1.3,
                          textUnderlineOffset: "4px",
                          textDecorationColor: (t) => t.palette.primary.main,
                          textWrap: "balance",
                        }}
                      >
                        {pub.title}
                      </Link>
                    </Typography>
                    <Typography
                      sx={{ fontFamily: serif, fontStyle: "italic", color: "text.secondary", fontSize: "0.975rem", mb: 1.5 }}
                    >
                      {pub.journal}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", lineHeight: 1.7, maxWidth: "70ch", textWrap: "pretty" }}
                    >
                      {pub.abstract}
                    </Typography>
                    <Link
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      underline="hover"
                      aria-label={`${data.readBtn}: ${pub.title}`}
                      sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mt: 1.5, fontSize: "0.875rem", fontWeight: 500 }}
                    >
                      {data.readBtn}
                      <OpenInNewIcon sx={{ fontSize: "0.95rem" }} />
                    </Link>
                  </Box>

                  {/* Miniatura: a "figura 1" do artigo. Decorativa: o título já é o link */}
                  <Box
                    aria-hidden="true"
                    sx={{
                      display: { xs: "none", sm: "block" },
                      alignSelf: "start",
                      aspectRatio: "4 / 3",
                      borderRadius: 1.5,
                      overflow: "hidden",
                      border: 1,
                      borderColor: "divider",
                      bgcolor: "#fff",
                      mt: 0.5,
                    }}
                  >
                    <Box
                      component="img"
                      src={pub.image}
                      alt=""
                      loading="lazy"
                      sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

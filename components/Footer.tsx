"use client";

import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  IconButton,
  Stack,
  Divider,
  Tooltip,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { socialLinks, translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionBackdrop from "@/components/SectionBackdrop";
import { firaCode } from "@/lib/theme";
import { EASE_OUT, HOVER, RevealGroup, RevealItem } from "@/lib/motion";

const iconMap: Record<string, React.ElementType> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
};

/** Botão que troca de estado ("Copiar" → "Copiado!") com um crossfade com blur. */
function CopyEmailButton({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduce = useReducedMotion();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Sem permissão de clipboard: o e-mail continua visível logo abaixo
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const variants = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, transform: "translateY(6px)", filter: "blur(2px)" },
        animate: { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
        exit: { opacity: 0, transform: "translateY(-6px)", filter: "blur(2px)" },
      };

  return (
    <Button
      variant="contained"
      size="large"
      onClick={copy}
      disableElevation
      aria-live="polite"
      sx={{ minWidth: 200, overflow: "hidden", fontFamily: firaCode.style.fontFamily }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <Box
          key={copied ? "done" : "idle"}
          component={motion.span}
          {...variants}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}
        >
          {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
          {copied ? done : label}
        </Box>
      </AnimatePresence>
    </Button>
  );
}

export default function Footer() {
  const { language } = useLanguage();
  const footerData = translations[language].footer;
  const heroData = translations[language].hero;
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      id="contact"
      aria-labelledby="contact-heading"
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: "background.default",
        borderTop: 1,
        borderColor: "divider",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <SectionBackdrop variant="network" />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <RevealGroup sx={{ textAlign: "center" }}>
          <RevealItem>
            <Typography
              id="contact-heading"
              variant="h2"
              component="h2"
              sx={{
                fontSize: { xs: "2rem", md: "2.5rem" },
                mb: 2,
              }}
            >
              {footerData.title}
            </Typography>
          </RevealItem>

          <RevealItem>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                mb: 4,
                maxWidth: 500,
                mx: "auto",
                textWrap: "balance",
              }}
            >
              {footerData.subtitle}
            </Typography>
          </RevealItem>

          <RevealItem>
            <CopyEmailButton
              email={heroData.email}
              label={footerData.copyEmail}
              done={footerData.copied}
            />
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 1.5, mb: 4 }}
            >
              {footerData.orWrite}{" "}
              <Box
                component="a"
                href={`mailto:${heroData.email}`}
                sx={{
                  color: "primary.main",
                  textDecoration: "none",
                  fontFamily: firaCode.style.fontFamily,
                  [HOVER]: { "&:hover": { textDecoration: "underline" } },
                }}
              >
                {heroData.email}
              </Box>
            </Typography>
          </RevealItem>

          <RevealItem>
            <Stack
              direction="row"
              spacing={2}
              component="nav"
              aria-label="Links de redes sociais"
              sx={{ mb: 6, justifyContent: "center" }}
            >
              {socialLinks.map((link) => {
                const Icon = iconMap[link.id];
                return (
                  <Tooltip key={link.id} title={link.name} arrow enterDelay={300}>
                    <IconButton
                      href={link.url}
                      target={link.id !== "email" ? "_blank" : undefined}
                      rel={link.id !== "email" ? "noopener noreferrer" : undefined}
                      aria-label={link.ariaLabel}
                      sx={{
                        bgcolor: "action.hover",
                        width: 48,
                        height: 48,
                        [HOVER]: {
                          "&:hover": {
                            bgcolor: "primary.main",
                            color: "primary.contrastText",
                          },
                        },
                      }}
                    >
                      <Icon />
                    </IconButton>
                  </Tooltip>
                );
              })}
            </Stack>
          </RevealItem>
        </RevealGroup>

        <Divider sx={{ mb: 4 }} />

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            fontFamily: firaCode.style.fontFamily,
            textAlign: "center",
          }}
        >
          © {currentYear} {heroData.name}. {footerData.rights}
        </Typography>
      </Container>
    </Box>
  );
}

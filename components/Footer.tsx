"use client";

import {
  Box,
  Container,
  Typography,
  IconButton,
  Stack,
  Divider,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { socialLinks, translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode } from "@/lib/theme";

const iconMap: Record<string, React.ElementType> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
};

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
        py: { xs: 6, md: 8 },
        bgcolor: "background.paper",
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center" }}>
          <Typography
            id="contact-heading"
            variant="h2"
            component="h2"
            sx={{
              fontSize: { xs: "1.5rem", md: "2rem" },
              mb: 2,
            }}
          >
            {footerData.title}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              mb: 4,
              maxWidth: 500,
              mx: "auto",
            }}
          >
            {footerData.subtitle}
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            component="nav"
            aria-label="Links de redes sociais"
            sx={{ mb: 4, justifyContent: "center" }}
          >
            {socialLinks.map((link) => {
              const Icon = iconMap[link.id];
              return (
                <IconButton
                  key={link.id}
                  href={link.url}
                  target={link.id !== "email" ? "_blank" : undefined}
                  rel={link.id !== "email" ? "noopener noreferrer" : undefined}
                  aria-label={link.ariaLabel}
                  sx={{
                    bgcolor: "action.hover",
                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    },
                    width: 48,
                    height: 48,
                  }}
                >
                  <Icon />
                </IconButton>
              );
            })}
          </Stack>

          <Divider sx={{ mb: 4 }} />

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              fontFamily: firaCode.style.fontFamily,
            }}
          >
            © {currentYear} {heroData.name}. {footerData.rights}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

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
import { socialLinks, profileData } from "@/lib/data";
import { firaCode } from "@/lib/theme";

const iconMap: Record<string, React.ElementType> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
};

export default function Footer() {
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
            Contato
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
            Interessado em colaborar em projetos de pesquisa ou desenvolvimento?
            Entre em contato através das redes abaixo.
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
            © {currentYear} {profileData.name}. Todos os direitos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

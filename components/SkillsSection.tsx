"use client";

import { Box, Container, Typography } from "@mui/material";
import FunctionsIcon from "@mui/icons-material/Functions";
import PsychologyIcon from "@mui/icons-material/Psychology";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionBackdrop from "@/components/SectionBackdrop";
import { firaCode } from "@/lib/theme";
import { CSS_EASE_OUT, HOVER, RevealGroup, RevealItem } from "@/lib/motion";

const iconMap: Record<string, React.ElementType> = {
  optimization: FunctionsIcon,
  ml: PsychologyIcon,
  web: CodeIcon,
  infra: StorageIcon,
};

export default function SkillsSection() {
  const { language } = useLanguage();
  const data = translations[language].skills;

  return (
    <Box
      component="section"
      id="skills"
      aria-labelledby="skills-heading"
      sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper", position: "relative", overflow: "hidden" }}
    >
      <SectionBackdrop variant="contours" />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <RevealGroup>
          <RevealItem>
            <Typography
              id="skills-heading"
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
              sx={{
                textAlign: "center",
                color: "text.secondary",
                mb: 6,
                maxWidth: 600,
                mx: "auto",
                textWrap: "balance",
              }}
            >
              {data.subtitle}
            </Typography>
          </RevealItem>
        </RevealGroup>

        <RevealGroup
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
            gap: 3,
          }}
        >
          {data.groups.map((group) => {
            const Icon = iconMap[group.id] ?? CodeIcon;
            return (
              <RevealItem key={group.id}>
                <Box
                  component="article"
                  sx={{
                    height: "100%",
                    p: { xs: 2.5, md: 3 },
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                    bgcolor: "background.paper",
                    transition: `border-color 200ms ease, transform 200ms ${CSS_EASE_OUT}`,
                    [HOVER]: {
                      "&:hover": { borderColor: "primary.main" },
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
                    <Box
                      aria-hidden="true"
                      sx={{
                        display: "grid",
                        placeItems: "center",
                        width: 40,
                        height: 40,
                        borderRadius: 1.5,
                        color: "primary.main",
                        bgcolor: (t) => `${t.palette.primary.main}1A`,
                      }}
                    >
                      <Icon fontSize="small" />
                    </Box>
                    <Typography variant="h3" component="h3" sx={{ fontSize: "1.0625rem" }}>
                      {group.title}
                    </Typography>
                  </Box>

                  <Box
                    component="ul"
                    sx={{ listStyle: "none", display: "flex", flexWrap: "wrap", gap: 1 }}
                  >
                    {group.items.map((skill) => (
                      <Box
                        component="li"
                        key={skill}
                        sx={{
                          fontFamily: firaCode.style.fontFamily,
                          fontSize: "0.75rem",
                          lineHeight: 1,
                          px: 1.25,
                          py: 0.875,
                          borderRadius: 1,
                          border: 1,
                          borderColor: "divider",
                          color: "text.secondary",
                        }}
                      >
                        {skill}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Box>
  );
}

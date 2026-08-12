"use client";

import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Grid,
} from "@mui/material";
import ArticleIcon from "@mui/icons-material/Article";
import { motion } from "framer-motion";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode } from "@/lib/theme";

export default function PublicationsSection() {
  const { language } = useLanguage();
  const publicationsData = translations[language].publications;

  return (
    <Box
      component="section"
      id="publications"
      aria-labelledby="publications-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.paper",
      }}
    >
      <Container
        maxWidth="lg"
        component={motion.div}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <Typography
          id="publications-heading"
          variant="h2"
          component="h2"
          sx={{
            textAlign: "center",
            mb: 2,
            fontSize: { xs: "2rem", md: "2.5rem" },
          }}
        >
          {publicationsData.title}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            mb: 6,
            maxWidth: 600,
            mx: "auto",
          }}
        >
          {publicationsData.subtitle}
        </Typography>

        <Grid container spacing={4}>
          {publicationsData.entries.map((pub) => (
            <Grid key={pub.id} size={{ xs: 12, md: 6 }}>
              <Card
                component="article"
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  border: 1,
                  borderColor: "divider",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: (theme) =>
                      `0 12px 24px ${theme.palette.mode === "dark" ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0.1)"}`,
                  },
                }}
              >
                <CardMedia
                  sx={{
                    height: 200,
                    position: "relative",
                    bgcolor: "action.hover",
                  }}
                >
                  <Box
                    component="img"
                    src={pub.image}
                    alt={`Figura principal do artigo: ${pub.title}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </CardMedia>

                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "primary.main",
                        fontFamily: firaCode.style.fontFamily,
                      }}
                    >
                      {pub.year}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "text.secondary",
                        fontFamily: firaCode.style.fontFamily,
                      }}
                    >
                      {pub.journal}
                    </Typography>
                  </Box>

                  <Typography
                    variant="h3"
                    component="h3"
                    sx={{
                      fontSize: "1.125rem",
                      mb: 2,
                      lineHeight: 1.4,
                    }}
                  >
                    {pub.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      lineHeight: 1.7,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {pub.abstract}
                  </Typography>
                </CardContent>

                <CardActions sx={{ px: 2, pb: 2 }}>
                  <Button
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="contained"
                    color="primary"
                    startIcon={<ArticleIcon />}
                    fullWidth
                    aria-label={`${publicationsData.readBtn}: ${pub.title}`}
                  >
                    {publicationsData.readBtn}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

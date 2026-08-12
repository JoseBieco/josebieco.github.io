"use client";

import { useRef, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  Stack,
  Grid,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import { motion } from "framer-motion";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode } from "@/lib/theme";

export default function ProjectsSection() {
  const sliderRef = useRef<HTMLElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const { language } = useLanguage();

  const projectsData = translations[language].projects;

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Multiplicador de velocidade
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <Box
      component="section"
      id="projects"
      aria-labelledby="projects-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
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
          id="projects-heading"
          variant="h2"
          component="h2"
          sx={{
            textAlign: "center",
            mb: 2,
            fontSize: { xs: "2rem", md: "2.5rem" },
          }}
        >
          {projectsData.title}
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
          {projectsData.subtitle}
        </Typography>

        <Box
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          sx={{
            display: "flex",
            overflowX: "auto",
            gap: 4,
            pb: 4, // Padding bottom para o scrollbar não encostar nos cards
            px: { xs: 2, md: 0 }, // Para não cortar a sombra nos cantos da tela no mobile
            scrollSnapType: isDown ? "none" : "x mandatory",
            cursor: isDown ? "grabbing" : "grab",
            userSelect: "none", // Previne a seleção de texto ao arrastar
            "&::-webkit-scrollbar": {
              height: 8,
            },
            "&::-webkit-scrollbar-track": {
              bgcolor: "background.paper",
              borderRadius: 4,
            },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: "primary.main",
              borderRadius: 4,
            },
          }}
        >
          {projectsData.entries.map((project) => (
            <Box
              key={project.id}
              sx={{
                width: { xs: "85vw", sm: 350, md: 400 },
                flexShrink: 0,
                scrollSnapAlign: "center",
              }}
            >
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
                    height: 160,
                    position: "relative",
                    bgcolor: "action.hover",
                  }}
                >
                  <Box
                    component="img"
                    src={project.image}
                    alt={`Preview do projeto ${project.name}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </CardMedia>

                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      color: "primary.main",
                      fontFamily: firaCode.style.fontFamily,
                      mb: 1,
                    }}
                  >
                    {project.startDate} — {project.endDate}
                  </Typography>

                  <Typography
                    variant="h3"
                    component="h3"
                    sx={{
                      fontSize: "1.125rem",
                      mb: 1.5,
                    }}
                  >
                    {project.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      lineHeight: 1.7,
                      mb: 2,
                      display: "-webkit-box",
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {project.description}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={0.5}
                    useFlexGap
                    sx={{
                      flexWrap: "wrap",
                    }}
                  >
                    {project.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontFamily: firaCode.style.fontFamily,
                          fontSize: "0.65rem",
                          height: 24,
                        }}
                      />
                    ))}
                  </Stack>
                </CardContent>

                <CardActions
                  sx={{
                    px: 2,
                    pb: 2,
                    gap: 1,
                    flexDirection: { xs: "column", sm: "row" },
                  }}
                >
                  <Button
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    color="primary"
                    startIcon={<GitHubIcon />}
                    size="small"
                    fullWidth
                    aria-label={`${projectsData.repoBtn} ${project.name}`}
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    {projectsData.repoBtn}
                  </Button>
                  {project.demoUrl !== "#" && (
                    <Button
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      color="secondary"
                      startIcon={<LaunchIcon />}
                      size="small"
                      fullWidth
                      aria-label={`${projectsData.demoBtn} ${project.name}`}
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      {projectsData.demoBtn}
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

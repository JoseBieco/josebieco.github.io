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
  Chip,
  Stack,
  Grid,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import { projectsData } from "@/lib/data";
import { firaCode } from "@/lib/theme";

export default function ProjectsSection() {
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
      <Container maxWidth="lg">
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
          Projetos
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
          Software e algoritmos desenvolvidos para pesquisa e aplicações
          práticas em otimização e machine learning.
        </Typography>

        <Grid container spacing={4}>
          {projectsData.map((project) => (
            <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 3 }}>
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
                      WebkitLineClamp: 3,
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
                    variant="outlined"
                    color="primary"
                    startIcon={<GitHubIcon />}
                    size="small"
                    fullWidth
                    aria-label={`Ver repositório do projeto ${project.name}`}
                  >
                    Repositório
                  </Button>
                  <Button
                    href={project.demoUrl}
                    variant="contained"
                    color="secondary"
                    startIcon={<LaunchIcon />}
                    size="small"
                    fullWidth
                    aria-label={`Ver demo ao vivo do projeto ${project.name}`}
                  >
                    Demo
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

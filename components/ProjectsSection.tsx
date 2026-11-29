"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Button, Container, Link, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import { translations, Project } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode } from "@/lib/theme";
import { HOVER, RevealGroup, RevealItem } from "@/lib/motion";

/**
 * Ícone do mod (campo `icon` em data.ts). Sem ícone, ou se o arquivo não
 * carregar, mostra um ícone genérico no lugar.
 */
function ModIcon({ src }: { src?: string }) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  // A imagem pode falhar antes da hidratação, quando o onError ainda não existe
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <Box
      aria-hidden="true"
      sx={{
        width: 56,
        height: 56,
        display: "grid",
        placeItems: "center",
        borderRadius: 1.5,
        overflow: "hidden",
        color: "secondary.main",
        bgcolor: (t) => `${t.palette.secondary.main}1A`,
        border: 1,
        borderColor: "divider",
      }}
    >
      {failed ? (
        <ViewInArIcon />
      ) : (
        <Box
          component="img"
          ref={ref}
          // encodeURI: o nome do arquivo pode ter espaços e "&"
          src={encodeURI(src ?? "")}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      )}
    </Box>
  );
}

/** Captura de tela num quadro neutro, sempre com a mesma proporção. */
function Screenshot({ project, ratio }: { project: Project; ratio: string }) {
  const href = project.demoUrl !== "#" ? project.demoUrl : project.repoUrl;
  return (
    <Box
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      sx={{
        display: "block",
        aspectRatio: ratio,
        borderRadius: 2,
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        bgcolor: "#0B1220",
        "& img": { transition: "opacity 200ms ease" },
        [HOVER]: { "&:hover img": { opacity: 0.85 } },
      }}
    >
      <Box
        component="img"
        src={project.image}
        alt=""
        loading="lazy"
        sx={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top", display: "block" }}
      />
    </Box>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <Typography
      sx={{ fontFamily: firaCode.style.fontFamily, fontSize: "0.75rem", color: "text.secondary", lineHeight: 1.8 }}
    >
      {tags.join(" / ")}
    </Typography>
  );
}

function Period({ project }: { project: Project }) {
  return (
    <Typography sx={{ fontFamily: firaCode.style.fontFamily, fontSize: "0.8125rem", color: "primary.main", mb: 1 }}>
      {project.startDate} – {project.endDate}
    </Typography>
  );
}

export default function ProjectsSection() {
  const { language } = useLanguage();
  const data = translations[language].projects;
  const mods = translations[language].mods;

  const featured = data.entries.find((p) => p.featured) ?? data.entries[0];
  const others = data.entries.filter((p) => p.id !== featured.id);
  const hasDemo = (p: Project) => p.demoUrl !== "#";

  const textLink = (href: string, label: string, icon: React.ReactNode, name: string) => (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      underline="hover"
      aria-label={`${label}: ${name}`}
      sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, fontSize: "0.875rem", fontWeight: 500 }}
    >
      {icon}
      {label}
    </Link>
  );

  return (
    <Box
      component="section"
      id="projects"
      aria-labelledby="projects-heading"
      sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}
    >
      <Container maxWidth="lg">
        <RevealGroup>
          <RevealItem>
            <Typography
              id="projects-heading"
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
              sx={{ textAlign: "center", color: "text.secondary", mb: { xs: 6, md: 8 }, maxWidth: 600, mx: "auto", textWrap: "balance" }}
            >
              {data.subtitle}
            </Typography>
          </RevealItem>

          {/* Projeto em destaque: o único em uso real */}
          <RevealItem>
            <Box
              component="article"
              aria-labelledby={`${featured.id}-title`}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "minmax(0, 7fr) minmax(0, 5fr)" },
                gap: { xs: 3, md: 6 },
                alignItems: "center",
              }}
            >
              <Screenshot project={featured} ratio="16 / 10" />
              <Box>
                <Period project={featured} />
                <Typography
                  id={`${featured.id}-title`}
                  variant="h3"
                  component="h3"
                  sx={{ fontSize: { xs: "1.5rem", md: "1.875rem" }, fontWeight: 700, letterSpacing: "-0.01em", mb: 1.5 }}
                >
                  {featured.name}
                </Typography>
                {featured.status && (
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 2,
                      fontSize: "0.875rem",
                      color: "primary.main",
                      "&::before": {
                        content: '""',
                        flexShrink: 0,
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "primary.main",
                        boxShadow: (t) => `0 0 0 4px ${t.palette.primary.main}33`,
                      },
                    }}
                  >
                    {featured.status}
                  </Box>
                )}
                <Typography sx={{ color: "text.secondary", lineHeight: 1.75, mb: 2, textWrap: "pretty" }}>
                  {featured.description}
                </Typography>
                <Box sx={{ mb: 3 }}>
                  <Tags tags={featured.tags} />
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2.5 }}>
                  {hasDemo(featured) && (
                    <Button
                      href={featured.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      disableElevation
                      startIcon={<LaunchIcon />}
                    >
                      {data.demoBtn}
                    </Button>
                  )}
                  {textLink(featured.repoUrl, data.repoBtn, <GitHubIcon sx={{ fontSize: "1.1rem" }} />, featured.name)}
                </Box>
              </Box>
            </Box>
          </RevealItem>
        </RevealGroup>

        {/* Demais projetos: todos visíveis, sem carrossel */}
        <RevealGroup
          sx={{
            mt: { xs: 8, md: 10 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            columnGap: 6,
          }}
        >
          {others.map((project) => (
            <RevealItem key={project.id}>
              <Box
                component="article"
                aria-labelledby={`${project.id}-title`}
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "168px minmax(0, 1fr)" },
                  gap: { xs: 2, sm: 3 },
                  py: 4,
                  borderTop: 1,
                  borderColor: "divider",
                  height: "100%",
                }}
              >
                <Box sx={{ alignSelf: "start" }}>
                  <Screenshot project={project} ratio="4 / 3" />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Period project={project} />
                  <Typography
                    id={`${project.id}-title`}
                    variant="h3"
                    component="h3"
                    sx={{ fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.35, mb: 1, textWrap: "balance" }}
                  >
                    {project.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 1.5, textWrap: "pretty" }}>
                    {project.description}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Tags tags={project.tags} />
                  </Box>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5 }}>
                    {hasDemo(project) &&
                      textLink(project.demoUrl, data.demoBtn, <LaunchIcon sx={{ fontSize: "1rem" }} />, project.name)}
                    {textLink(project.repoUrl, data.repoBtn, <GitHubIcon sx={{ fontSize: "1rem" }} />, project.name)}
                  </Box>
                </Box>
              </Box>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Fora da pesquisa: mods publicados. Mais discreto que os projetos acima */}
        <Box sx={{ mt: { xs: 8, md: 10 } }}>
          <Typography component="h3" sx={{ fontSize: { xs: "1.25rem", md: "1.375rem" }, fontWeight: 600, mb: 0.5 }}>
            {mods.title}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
            {mods.subtitle}
          </Typography>
          <RevealGroup
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
              columnGap: 4,
            }}
          >
            {mods.entries.map((mod) => (
              <RevealItem key={mod.id}>
                <Box
                  component="article"
                  aria-labelledby={`${mod.id}-title`}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "56px minmax(0, 1fr)",
                    gap: 2,
                    py: 3,
                    borderTop: 1,
                    borderColor: "divider",
                    height: "100%",
                  }}
                >
                  <ModIcon src={mod.icon} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography id={`${mod.id}-title`} component="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {mod.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65, mb: 1.5, textWrap: "pretty" }}>
                      {mod.description}
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5 }}>
                      {textLink(mod.curseforgeUrl, mods.curseforgeBtn, <LaunchIcon sx={{ fontSize: "1rem" }} />, mod.name)}
                      {textLink(mod.repoUrl, mods.repoBtn, <GitHubIcon sx={{ fontSize: "1rem" }} />, mod.name)}
                    </Box>
                  </Box>
                </Box>
              </RevealItem>
            ))}
          </RevealGroup>
        </Box>
      </Container>
    </Box>
  );
}

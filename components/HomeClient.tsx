"use client";
import { useEffect } from "react";
import { Box } from "@mui/material";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import ResearchSection from "@/components/ResearchSection";
import SkillsSection from "@/components/SkillsSection";
import PublicationsSection from "@/components/PublicationsSection";
import NotesSection from "@/components/NotesSection";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import type { NoteMeta } from "@/lib/notes";

export default function HomeClient({ notes }: { notes: NoteMeta[] }) {
  // Ao chegar com uma âncora (ex.: /#projects vindo de /notas), rola até a
  // seção depois que o conteúdo monta; o salto nativo acontece cedo demais.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "auto" });
    }, 50);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <Header />
      <Box component="main">
        <HeroSection />
        <ResearchSection />
        <TimelineSection />
        <SkillsSection />
        <PublicationsSection />
        {/* Sem resumos publicados, a seção não aparece */}
        {notes.length > 0 && <NotesSection notes={notes.slice(0, 3)} total={notes.length} />}
        <ProjectsSection />
      </Box>
      <Footer />
      <BackToTop />
    </>
  );
}

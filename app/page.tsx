"use client";
import { Box } from "@mui/material";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import PublicationsSection from "@/components/PublicationsSection";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Header />
      <Box component="main">
        <HeroSection />
        <TimelineSection />
        <PublicationsSection />
        <ProjectsSection />
      </Box>
      <Footer />
      <BackToTop />
    </>
  );
}

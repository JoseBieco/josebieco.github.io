"use client";

import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
} from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";
import { translations, TimelineEntry } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { firaCode } from "@/lib/theme";

interface TimelineItemProps {
  entry: TimelineEntry;
  isLast: boolean;
}

function TimelineItem({ entry, isLast }: TimelineItemProps) {
  return (
    <Box
      component="article"
      sx={{
        display: "flex",
        gap: { xs: 2, md: 3 },
        pb: isLast ? 0 : 4,
        position: "relative",
      }}
    >
      {/* Timeline line */}
      {!isLast && (
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            left: { xs: 27, md: 30 },
            top: 60,
            bottom: 0,
            width: 2,
            bgcolor: "divider",
          }}
        />
      )}

      {/* Logo */}
      <Box
        sx={{
          width: { xs: 56, md: 64 },
          height: { xs: 56, md: 64 },
          flexShrink: 0,
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: "background.paper",
          border: 1,
          borderColor: "divider",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Image
          src={entry.logo}
          alt={`Logo de ${entry.institution}`}
          fill
          style={{
            objectFit: "contain", // Faz a logo caber inteira sem cortar
            padding: "8px", // Dá um "respiro" para a logo não encostar na borda
          }}
        />
      </Box>

      {/* Content */}
      <Card
        sx={{
          flexGrow: 1,
          bgcolor: "background.paper",
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent
          sx={{ p: { xs: 2, md: 3 }, "&:last-child": { pb: { xs: 2, md: 3 } } }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 1,
              mb: 1,
            }}
          >
            <Typography
              variant="subtitle2"
              component="span"
              sx={{
                color: "primary.main",
                fontFamily: firaCode.style.fontFamily,
              }}
            >
              {entry.startDate} — {entry.endDate}
            </Typography>
          </Box>

          <Typography
            variant="h3"
            component="h3"
            sx={{ fontSize: { xs: "1rem", md: "1.125rem" }, mb: 0.5 }}
          >
            {entry.role}
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mb: 2, fontWeight: 500 }}
          >
            {entry.institution}
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "text.secondary", lineHeight: 1.7 }}
          >
            {entry.description}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

export default function TimelineSection() {
  const [tabValue, setTabValue] = useState(0);
  const { language } = useLanguage();

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const timelineData = translations[language].timeline;
  const academicEntries = timelineData.entries.filter((e) => e.type === "academic");
  const professionalEntries = timelineData.entries.filter(
    (e) => e.type === "professional",
  );

  const currentEntries = tabValue === 0 ? academicEntries : professionalEntries;

  return (
    <Box
      component="section"
      id="timeline"
      aria-labelledby="timeline-heading"
      sx={{
        pt: { xs: 4, md: 4 },
        pb: { xs: 8, md: 12 },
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
          id="timeline-heading"
          variant="h2"
          component="h2"
          sx={{
            textAlign: "center",
            mb: 2,
            fontSize: { xs: "2rem", md: "2.5rem" },
          }}
        >
          {timelineData.title}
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
          {timelineData.subtitle}
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            aria-label="Selecionar tipo de trajetória"
            sx={{
              "& .MuiTab-root": {
                fontFamily: firaCode.style.fontFamily,
                textTransform: "none",
                fontSize: "0.875rem",
              },
            }}
          >
            <Tab
              label={timelineData.academic}
              id="tab-academic"
              aria-controls="tabpanel-academic"
            />
            <Tab
              label={timelineData.professional}
              id="tab-professional"
              aria-controls="tabpanel-professional"
            />
          </Tabs>
        </Box>

        <Box
          role="tabpanel"
          id={tabValue === 0 ? "tabpanel-academic" : "tabpanel-professional"}
          aria-labelledby={tabValue === 0 ? "tab-academic" : "tab-professional"}
          sx={{ maxWidth: 800, mx: "auto" }}
        >
          {currentEntries.map((entry, index) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              isLast={index === currentEntries.length - 1}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

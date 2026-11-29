"use client";

import { Box, Container, Typography } from "@mui/material";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { RevealGroup, RevealItem } from "@/lib/motion";
import {
  BilevelVisual,
  BranchAndBoundVisual,
  InverseProblemVisual,
  KMeansVisual,
  SirNetworkVisual,
  TabuSearchVisual,
} from "./ResearchVisuals";

export default function ResearchSection() {
  const { language } = useLanguage();
  const data = translations[language].research;
  const common = { replay: data.replay, labels: data.labels };

  return (
    <Box
      component="section"
      id="research"
      aria-labelledby="research-heading"
      sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}
    >
      <Container maxWidth="lg">
        <RevealGroup>
          <RevealItem>
            <Typography
              id="research-heading"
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
              sx={{ textAlign: "center", color: "text.secondary", mb: 6, maxWidth: 600, mx: "auto", textWrap: "balance" }}
            >
              {data.subtitle}
            </Typography>
          </RevealItem>
        </RevealGroup>

        <RevealGroup
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          <RevealItem>
            <BilevelVisual {...data.items.bilevel} {...common} />
          </RevealItem>
          <RevealItem>
            <KMeansVisual {...data.items.kmeans} {...common} />
          </RevealItem>
          <RevealItem>
            <TabuSearchVisual {...data.items.tabu} {...common} />
          </RevealItem>
          <RevealItem>
            <BranchAndBoundVisual {...data.items.branchAndBound} {...common} />
          </RevealItem>
          <RevealItem>
            <SirNetworkVisual {...data.items.sir} {...common} />
          </RevealItem>
          <RevealItem>
            <InverseProblemVisual {...data.items.inverse} {...common} />
          </RevealItem>
        </RevealGroup>
      </Container>
    </Box>
  );
}

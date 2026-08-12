"use client";

import { Box, Button, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/data";
import { firaCode } from "@/lib/theme";
import HomeIcon from "@mui/icons-material/Home";
import Header from "@/components/Header";

export default function NotFound() {
  const { language } = useLanguage();
  const data = translations[language].notFound;

  return (
    <>
      <Header />
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          bgcolor: "background.default",
        }}
      >
        {/* Decorative Background Elements */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: "150vw",
            height: "150vw",
            maxHeight: "1200px",
            maxWidth: "1200px",
            border: "1px solid",
            borderColor: "var(--mui-palette-divider)",
            borderRadius: "40%",
            opacity: 0.1,
            zIndex: 0,
          }}
        />
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 70,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: "100vw",
            height: "100vw",
            maxHeight: "800px",
            maxWidth: "800px",
            border: "2px dashed",
            borderColor: "var(--mui-palette-primary-main)",
            borderRadius: "35%",
            opacity: 0.05,
            zIndex: 0,
          }}
        />

        <Container
          maxWidth="sm"
          sx={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
          }}
        >
          {/* Animated 404 text */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, scale: 0.8, y: 0 }}
            animate={{ opacity: 1, scale: 1, y: [0, -20, 0] }}
            transition={{
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              scale: { type: "spring", stiffness: 100, damping: 10, delay: 0.1 },
              opacity: { duration: 0.5, delay: 0.1 }
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontFamily: firaCode.style.fontFamily,
                fontSize: { xs: "6rem", md: "10rem" },
                fontWeight: 900,
                lineHeight: 1,
                background: (theme) =>
                  `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: "text",
                textFillColor: "transparent",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: (theme) =>
                  `0 0 40px ${theme.palette.primary.main}40`,
                display: "inline-block",
              }}
            >
              404
            </Typography>
          </Box>

          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Typography
              variant="h4"
              component="h2"
              sx={{
                mb: 2,
                fontWeight: 600,
                color: "text.primary",
              }}
            >
              {data.subtitle}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                mb: 4,
                lineHeight: 1.7,
              }}
            >
              {data.description}
            </Typography>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                component={Link}
                href="/"
                variant="contained"
                size="large"
                startIcon={<HomeIcon />}
                sx={{
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  boxShadow: (theme) =>
                    `0 8px 20px -6px ${theme.palette.primary.main}`,
                }}
              >
                {data.button}
              </Button>
            </motion.div>
          </Box>
        </Container>
      </Box>
    </>
  );
}

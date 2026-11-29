"use client";

import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
  useMediaQuery,
  Typography,
  alpha,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import CloseIcon from "@mui/icons-material/Close";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { useColorMode } from "./ThemeRegistry";
import Logo from "./Logo";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { EASE_OUT, HOVER } from "@/lib/motion";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { toggleColorMode, mode } = useColorMode();
  const { language, setLanguage } = useLanguage();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const currentNav = translations[language].nav;

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    } else {
      // Fora da página inicial (ex.: /notas): volta para a seção na home
      window.location.assign(`/${href}`);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = currentNav.map((item) => item.href.substring(1));
      let current = "";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= 100) {
            current = section;
          }
        }
      }

      // No fim da página o contato (rodapé curto) nunca chega ao meio da tela
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) current = sections[sections.length - 1];
      if (window.scrollY < 100) current = sections[0];

      setScrolled(window.scrollY > 8);
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentNav]);

  const drawer = (
    <Box
      sx={{
        height: "100%",
        bgcolor: "background.paper",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
        <IconButton
          onClick={handleDrawerToggle}
          aria-label="Fechar menu de navegação"
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <List component="nav" aria-label="Navegação principal mobile">
        {currentNav.map((item) => {
          const active = activeSection === item.href.substring(1);
          return (
            <ListItem key={item.id} disablePadding>
              <ListItemButton
                onClick={() => handleNavClick(item.href)}
                aria-current={active ? "location" : undefined}
                sx={{
                  py: 2,
                  borderLeft: 3,
                  borderColor: active ? "primary.main" : "transparent",
                }}
              >
                <ListItemText
                  primary={
                    <Typography
                      variant="button"
                      component="span"
                      sx={{
                        fontSize: "1rem",
                        color: active ? "primary.main" : "text.primary",
                        fontWeight: active ? 700 : 400,
                      }}
                    >
                      {item.label}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        component="header"
        position="fixed"
        elevation={0}
        sx={{
          // Translúcido com blur: o conteúdo passa por baixo e dá noção de profundidade
          bgcolor: (t) => alpha(t.palette.background.paper, 0.72),
          backdropFilter: "saturate(180%) blur(12px)",
          WebkitBackdropFilter: "saturate(180%) blur(12px)",
          borderBottom: 1,
          borderColor: scrolled ? "divider" : "transparent",
          transition: "border-color 200ms ease",
          color: "text.primary",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: "lg",
            width: "100%",
            mx: "auto",
            px: { xs: 2, sm: 3 },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <Box
              component="a"
              href="#about"
              aria-label="Ir para o início"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                handleNavClick("#about");
              }}
              sx={{ display: "inline-flex", borderRadius: 1 }}
            >
              <Logo size={36} />
            </Box>
          </Box>

          {!isMobile && (
            <Box
              component="nav"
              aria-label="Navegação principal"
              sx={{ display: "flex", gap: 0.5 }}
            >
              {currentNav.map((item) => {
                const active = activeSection === item.href.substring(1);
                return (
                  <Button
                    key={item.id}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={active ? "location" : undefined}
                    sx={{
                      position: "relative",
                      color: active ? "primary.main" : "text.secondary",
                      fontWeight: active ? 600 : 400,
                      borderRadius: 1,
                      px: 1.5,
                      [HOVER]: {
                        "&:hover": { color: "text.primary", bgcolor: "action.hover" },
                      },
                    }}
                  >
                    {item.label}
                    {/* Indicador único que desliza entre os itens */}
                    {active && (
                      <Box
                        component={motion.span}
                        layoutId="nav-indicator"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", duration: 0.4, bounce: 0.1 }
                        }
                        sx={{
                          position: "absolute",
                          left: 12,
                          right: 12,
                          bottom: 2,
                          height: 2,
                          borderRadius: 1,
                          bgcolor: "primary.main",
                        }}
                      />
                    )}
                  </Button>
                );
              })}
            </Box>
          )}

          <IconButton
            onClick={toggleColorMode}
            aria-label={
              mode === "dark" ? "Ativar modo claro" : "Ativar modo escuro"
            }
            sx={{ ml: 2, overflow: "hidden" }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <Box
                key={mode}
                component={motion.span}
                initial={{ opacity: 0, transform: "rotate(-90deg) scale(0.6)", filter: "blur(2px)" }}
                animate={{ opacity: 1, transform: "rotate(0deg) scale(1)", filter: "blur(0px)" }}
                exit={{ opacity: 0, transform: "rotate(90deg) scale(0.6)", filter: "blur(2px)" }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                sx={{ display: "inline-flex" }}
              >
                {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
              </Box>
            </AnimatePresence>
          </IconButton>

          <Button
            onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
            aria-label={language === "pt" ? "Switch to English" : "Mudar para Português"}
            sx={{
              ml: 1,
              minWidth: 40,
              color: "text.primary",
              fontWeight: "bold",
              px: 1,
            }}
          >
            {language === "pt" ? "EN" : "PT"}
          </Button>

          {isMobile && (
            <IconButton
              aria-label="Abrir menu de navegação"
              onClick={handleDrawerToggle}
              sx={{ ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
        {/* Progresso de leitura: ligado direto à rolagem, sem easing */}
        <Box
          component={motion.div}
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: -1,
            height: 2,
            transformOrigin: "0% 50%",
            background: (t) =>
              `linear-gradient(90deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
            opacity: scrolled ? 1 : 0,
            transition: "opacity 200ms ease",
          }}
        />
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        transitionDuration={{ enter: 320, exit: 220 }}
        slotProps={{
          // Curva estilo iOS para gavetas
          transition: { easing: "cubic-bezier(0.32, 0.72, 0, 1)" },
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { width: 280 },
        }}
      >
        {drawer}
      </Drawer>

      {/* Spacer for fixed header */}
      <Toolbar />
    </>
  );
}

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
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import CloseIcon from "@mui/icons-material/Close";
import { useColorMode } from "./ThemeRegistry";
import Logo from "./Logo";
import { translations } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { toggleColorMode, mode } = useColorMode();
  const { language, setLanguage } = useLanguage();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const currentNav = translations[language].nav;

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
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
          // Verifica se a seção está visível na tela (com margem de segurança)
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= 100) {
            current = section;
          }
        }
      }
      
      // Quando estiver no topo absoluto da página, foca no primeiro item se aplicável
      if (window.scrollY < 100) {
        current = sections[0];
      }
      
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // chamada inicial
    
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
        {currentNav.map((item) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              onClick={() => handleNavClick(item.href)}
              sx={{ py: 2 }}
            >
              <ListItemText
                primary={
                  <Typography
                    variant="button"
                    component="span"
                    sx={{ 
                      fontSize: "1rem",
                      color: activeSection === item.href.substring(1) ? "primary.main" : "text.primary",
                      fontWeight: activeSection === item.href.substring(1) ? 700 : 400,
                    }}
                  >
                    {item.label}
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>
        ))}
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
          bgcolor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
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
            <Logo size={36} />
          </Box>

          {!isMobile && (
            <Box
              component="nav"
              aria-label="Navegação principal"
              sx={{ display: "flex", gap: 1 }}
            >
              {currentNav.map((item) => (
                <Button
                  key={item.id}
                  onClick={() => handleNavClick(item.href)}
                  sx={{
                    color: activeSection === item.href.substring(1) ? "primary.main" : "text.primary",
                    fontWeight: activeSection === item.href.substring(1) ? 600 : 400,
                    borderBottom: activeSection === item.href.substring(1) ? "2px solid" : "2px solid transparent",
                    borderColor: "primary.main",
                    borderRadius: 0,
                    px: 2,
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          <IconButton
            onClick={toggleColorMode}
            aria-label={
              mode === "dark" ? "Ativar modo claro" : "Ativar modo escuro"
            }
            sx={{ ml: 2 }}
          >
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          <Button
            onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
            sx={{
              ml: 1,
              minWidth: "auto",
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
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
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

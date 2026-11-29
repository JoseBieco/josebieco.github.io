import { PaletteMode } from '@mui/material';
import { Inter, Fira_Code, Source_Serif_4 } from 'next/font/google';

// Configuração das fontes via next/font (otimizadas automaticamente)
export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['Helvetica', 'Arial', 'sans-serif'],
});

// Serifa usada só no conteúdo acadêmico (dissertação e referências)
export const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

export const firaCode = Fira_Code({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['monospace'],
});

// Função que retorna os tokens de design com base no modo (light/dark)
export const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // Paleta Light Mode
          primary: {
            main: '#0F766E', // Teal escuro para contraste
            light: '#14B8A6',
            dark: '#0B5345',
            contrastText: '#FFFFFF',
          },
          secondary: {
            main: '#1D4ED8', // Azul elétrico para botões/links
            light: '#3B82F6',
            dark: '#1E3A8A',
            contrastText: '#FFFFFF',
          },
          background: {
            default: '#F8FAFC', // Slate 50 (fundo geral)
            paper: '#FFFFFF',   // Cards e containers
          },
          text: {
            primary: '#0F172A', // Slate 900 (alta legibilidade)
            secondary: '#475569', // Slate 600 (descrições e datas)
          },
          divider: '#E2E8F0',
        }
      : {
          // Paleta Dark Mode
          primary: {
            main: '#2DD4BF', // Teal vibrante para chamar atenção no escuro
            light: '#5EEAD4',
            dark: '#0F766E',
            contrastText: '#0F172A',
          },
          secondary: {
            main: '#38BDF8', // Azul claro/Sky
            light: '#7DD3FC',
            dark: '#0284C7',
            contrastText: '#0F172A',
          },
          background: {
            default: '#0F172A', // Slate 900 (fundo profundo)
            paper: '#1E293B',   // Slate 800 (elevação de cards)
          },
          text: {
            primary: '#F8FAFC', // Slate 50 (texto principal claro)
            secondary: '#94A3B8', // Slate 400 (textos de apoio)
          },
          divider: '#334155',
        }),
  },
  typography: {
    fontFamily: inter.style.fontFamily,
    // Utilizando a fonte monoespaçada para elementos específicos (tags, datas, botões secundários)
    button: {
      fontFamily: firaCode.style.fontFamily,
      textTransform: 'none' as const, // Remove o uppercase padrão do MUI para um visual mais moderno
      fontWeight: 500,
    },
    overline: {
      fontFamily: firaCode.style.fontFamily,
      letterSpacing: '0.1em',
      fontSize: '0.75rem',
    },
    subtitle2: {
      fontFamily: firaCode.style.fontFamily,
      fontWeight: 400,
    },
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8, // Bordas levemente arredondadas, aspecto técnico e limpo
  },
  components: {
    // Sobrescritas globais de componentes para adequação de acessibilidade e design
    // Feedback de clique: todo elemento pressionável "afunda" levemente.
    MuiButtonBase: {
      styleOverrides: {
        root: {
          transitionProperty: 'background-color, box-shadow, border-color, color, transform',
          transitionDuration: '160ms',
          transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
          '&:active': { transform: 'scale(0.97)' },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '6px',
          padding: '8px 16px',
          '&:active': { transform: 'scale(0.97)' },
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: { '&:active': { transform: 'scale(0.94)', boxShadow: 'none' } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Remove o overlay padrão do dark mode do MUI
          boxShadow: mode === 'light' 
            ? '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' 
            : '0 4px 6px -1px rgb(0 0 0 / 0.3)',
        },
      },
    },
  },
});
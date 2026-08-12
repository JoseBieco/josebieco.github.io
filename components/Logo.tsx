'use client';

import { Box, useTheme } from '@mui/material';

interface LogoProps {
  size?: number;
}

export default function Logo({ size = 40 }: LogoProps) {
  const theme = useTheme();
  const primaryColor = theme.palette.primary.main;
  const secondaryColor = theme.palette.secondary.main;

  return (
    <Box
      component="svg"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label="Logo representando interconexão de nós em grafo"
      role="img"
      sx={{ display: 'block' }}
    >
      {/* Arestas do grafo */}
      <line x1="50" y1="20" x2="20" y2="50" stroke={primaryColor} strokeWidth="3" />
      <line x1="50" y1="20" x2="80" y2="50" stroke={primaryColor} strokeWidth="3" />
      <line x1="20" y1="50" x2="35" y2="80" stroke={primaryColor} strokeWidth="3" />
      <line x1="80" y1="50" x2="65" y2="80" stroke={primaryColor} strokeWidth="3" />
      <line x1="35" y1="80" x2="65" y2="80" stroke={primaryColor} strokeWidth="3" />
      <line x1="20" y1="50" x2="50" y2="50" stroke={secondaryColor} strokeWidth="2" strokeDasharray="4 2" />
      <line x1="50" y1="50" x2="80" y2="50" stroke={secondaryColor} strokeWidth="2" strokeDasharray="4 2" />
      <line x1="50" y1="50" x2="50" y2="20" stroke={secondaryColor} strokeWidth="2" strokeDasharray="4 2" />
      <line x1="50" y1="50" x2="35" y2="80" stroke={secondaryColor} strokeWidth="2" strokeDasharray="4 2" />
      <line x1="50" y1="50" x2="65" y2="80" stroke={secondaryColor} strokeWidth="2" strokeDasharray="4 2" />
      
      {/* Nós do grafo */}
      <circle cx="50" cy="20" r="8" fill={primaryColor} />
      <circle cx="20" cy="50" r="8" fill={primaryColor} />
      <circle cx="80" cy="50" r="8" fill={primaryColor} />
      <circle cx="35" cy="80" r="8" fill={primaryColor} />
      <circle cx="65" cy="80" r="8" fill={primaryColor} />
      <circle cx="50" cy="50" r="6" fill={secondaryColor} />
    </Box>
  );
}

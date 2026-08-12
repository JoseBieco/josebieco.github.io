'use client';

import { Box, Container, Typography, Chip, Stack } from '@mui/material';
import Image from 'next/image';
import { profileData } from '@/lib/data';
import { firaCode } from '@/lib/theme';

export default function HeroSection() {
  const specializations = profileData.specialization.split(' • ');

  return (
    <Box
      component="section"
      id="about"
      aria-labelledby="about-heading"
      sx={{
        py: { xs: 8, md: 12 },
        minHeight: { md: '80vh' },
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: { xs: 4, md: 8 },
          }}
        >
          <Box
            sx={{
              position: 'relative',
              width: { xs: 200, md: 280 },
              height: { xs: 200, md: 280 },
              flexShrink: 0,
              borderRadius: '50%',
              overflow: 'hidden',
              border: 4,
              borderColor: 'primary.main',
              boxShadow: (theme) =>
                `0 0 40px ${theme.palette.primary.main}30`,
            }}
          >
            <Image
              src={profileData.profileImage}
              alt={`Foto de perfil de ${profileData.name}`}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </Box>

          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="overline"
              component="p"
              sx={{ color: 'primary.main', mb: 1 }}
            >
              Bem-vindo ao meu portfólio
            </Typography>

            <Typography
              id="about-heading"
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                mb: 1,
                color: 'text.primary',
              }}
            >
              {profileData.name}
            </Typography>

            <Typography
              variant="h2"
              component="p"
              sx={{
                fontSize: { xs: '1.25rem', md: '1.5rem' },
                color: 'text.secondary',
                mb: 3,
                fontWeight: 400,
              }}
            >
              {profileData.headline}
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              sx={{
                mb: 4,
                flexWrap: 'wrap',
                justifyContent: { xs: 'center', md: 'flex-start' },
                gap: 1,
              }}
            >
              {specializations.map((spec) => (
                <Chip
                  key={spec}
                  label={spec}
                  variant="outlined"
                  sx={{
                    fontFamily: firaCode.style.fontFamily,
                    fontSize: '0.75rem',
                    borderColor: 'primary.main',
                    color: 'primary.main',
                  }}
                />
              ))}
            </Stack>

            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: 600,
                lineHeight: 1.8,
                mx: { xs: 'auto', md: 0 },
              }}
            >
              {profileData.bio}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

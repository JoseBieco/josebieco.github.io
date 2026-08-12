'use client';

import { useState } from 'react';
import { Box, Container, Typography, Chip, Stack } from '@mui/material';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { profileData } from '@/lib/data';
import { firaCode } from '@/lib/theme';

export default function HeroSection() {
  const [isFlipped, setIsFlipped] = useState(false);
  const specializations = profileData.specialization.split(' • ');

  return (
    <Box
      component="section"
      id="about"
      aria-labelledby="about-heading"
      sx={{
        pt: { xs: 8, md: 12 },
        pb: { xs: 4, md: 6 },
        minHeight: { md: '60vh' },
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: { xs: 4, md: 8 },
          }}
        >
          <Box
            component={motion.div}
            whileHover={{ scale: 1.05 }}
            onClick={() => setIsFlipped(!isFlipped)}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
            sx={{
              position: 'relative',
              width: { xs: 200, md: 280 },
              height: { xs: 200, md: 280 },
              flexShrink: 0,
              borderRadius: '50%',
              border: 4,
              borderColor: 'primary.main',
              boxShadow: (theme) =>
                `0 0 40px ${theme.palette.primary.main}80`, // Glow intensificado
              cursor: 'pointer',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Frente - Foto de perfil */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backfaceVisibility: 'hidden',
                borderRadius: '50%',
                overflow: 'hidden',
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

            {/* Verso - Logo Completa */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backfaceVisibility: 'hidden',
                borderRadius: '50%',
                overflow: 'hidden',
                transform: 'rotateY(180deg)',
                bgcolor: '#0a0d14',
              }}
            >
              <Image
                src="/images/logo.jpg"
                alt="Logo Completa José Bieco"
                fill
                style={{ objectFit: 'contain' }}
              />
            </Box>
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
              component="div"
              sx={{
                fontSize: { xs: '1.25rem', md: '1.5rem' },
                color: 'text.secondary',
                mb: 3,
                fontWeight: 400,
                minHeight: '2em', // Previne pulos no layout enquanto digita
              }}
            >
              <TypeAnimation
                sequence={[
                  'Pesquisador',
                  2000,
                  'Desenvolvedor de Software',
                  2000,
                  'Especialista em Otimização',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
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

'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, Button, Container, Typography, Chip, Stack } from '@mui/material';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import MailOutlineIcon from '@mui/icons-material/MailOutlined';
import { translations } from '@/lib/data';
import { useLanguage } from '@/contexts/LanguageContext';
import { firaCode } from '@/lib/theme';
import HeroNetwork from './HeroNetwork';
import { EASE_OUT, HOVER, RevealGroup, RevealItem } from '@/lib/motion';

/** Número que conta até o valor final uma única vez, ao entrar na tela. */
function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    if (reduce) {
      node.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 0.9,
      ease: EASE_OUT,
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, reduce]);

  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {`${value}${suffix}`}
    </span>
  );
}

export default function HeroSection() {
  const [isFlipped, setIsFlipped] = useState(false);
  const { language } = useLanguage();
  const reduce = useReducedMotion();

  const t = translations[language];
  const heroData = t.hero;
  const specializations = heroData.specialization.split(' • ');

  // Números derivados dos próprios dados: se mudar o conteúdo, eles acompanham
  const firstJob = new Date(2021, 1); // Likkn Software, Fev 2021
  const years = Math.floor(
    (Date.now() - firstJob.getTime()) / (365.25 * 24 * 3600 * 1000),
  );
  const stats = [
    { value: years, suffix: '+', label: heroData.stats.years },
    { value: t.publications.entries.length, label: heroData.stats.publications },
    { value: t.projects.entries.length, label: heroData.stats.projects },
    {
      value: t.timeline.entries.filter(
        (e) =>
          e.type === 'academic' &&
          !/Bachar|Bachelor/.test(e.role) &&
          !/Presente|Present/.test(e.endDate),
      ).length,
      label: heroData.stats.degrees,
    },
  ];

  const scrollTo = (href: string) =>
    document
      .querySelector(href)
      ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  return (
    <Box
      component="section"
      id="about"
      aria-labelledby="about-heading"
      sx={{
        pt: { xs: 6, md: 10 },
        pb: { xs: 4, md: 6 },
        minHeight: { md: '60vh' },
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        // Brilho sutil de fundo para dar profundidade ao topo
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: '-20% -10% auto auto',
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: (theme) =>
            `radial-gradient(closest-side, ${theme.palette.primary.main}22, transparent)`,
          pointerEvents: 'none',
        },
      }}
    >
      <HeroNetwork />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <RevealGroup
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: { xs: 4, md: 8 },
          }}
        >
          <RevealItem sx={{ textAlign: 'center' }}>
            <Box
              component={motion.button}
              type="button"
              onClick={() => setIsFlipped(!isFlipped)}
              aria-pressed={isFlipped}
              aria-label={heroData.flipHint}
              title={heroData.flipHint}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: 'spring', duration: 0.7, bounce: 0.15 }
              }
              sx={{
                all: 'unset',
                display: 'block',
                position: 'relative',
                width: { xs: 200, md: 280 },
                height: { xs: 200, md: 280 },
                flexShrink: 0,
                borderRadius: '50%',
                border: 4,
                borderColor: 'primary.main',
                boxShadow: (theme) => `0 0 40px ${theme.palette.primary.main}60`,
                cursor: 'pointer',
                transformStyle: 'preserve-3d',
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: 6,
                },
                // A sombra cresce no hover, sem escalar o elemento 3D
                [HOVER]: {
                  transition: 'box-shadow 250ms ease',
                  '&:hover': {
                    boxShadow: (theme) => `0 0 56px ${theme.palette.primary.main}90`,
                  },
                },
              }}
            >
              {/* Frente - Foto de perfil */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  borderRadius: '50%',
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={heroData.profileImage}
                  alt={`Foto de perfil de ${heroData.name}`}
                  fill
                  sizes="280px"
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </Box>

              {/* Verso - Logo Completa */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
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
                  sizes="280px"
                  style={{ objectFit: 'contain' }}
                />
              </Box>
            </Box>
          </RevealItem>

          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <RevealItem>
              <Typography
                variant="overline"
                component="p"
                sx={{ color: 'primary.main', mb: 1 }}
              >
                {heroData.welcome}
              </Typography>
            </RevealItem>

            <RevealItem>
              <Typography
                id="about-heading"
                variant="h1"
                component="h1"
                sx={{
                  fontSize: { xs: '2.25rem', md: '3.5rem' },
                  mb: 1,
                  color: 'text.primary',
                  textWrap: 'balance',
                }}
              >
                {heroData.name}
              </Typography>
            </RevealItem>

            <RevealItem>
              <Typography
                variant="h2"
                component="div"
                sx={{
                  fontSize: { xs: '1.25rem', md: '1.5rem' },
                  color: 'text.secondary',
                  mb: 3,
                  fontWeight: 400,
                  minHeight: '2em',
                }}
              >
                {reduce ? (
                  heroData.headline
                ) : (
                  <TypeAnimation
                    key={language}
                    sequence={heroData.roles.flatMap((role) => [role, 2000])}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                )}
              </Typography>
            </RevealItem>

            <RevealItem>
              <Stack
                direction="row"
                useFlexGap
                sx={{
                  mb: 3,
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
            </RevealItem>

            <RevealItem>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 600,
                  lineHeight: 1.8,
                  mx: { xs: 'auto', md: 0 },
                  mb: 4,
                  textWrap: 'pretty',
                }}
              >
                {heroData.bio}
              </Typography>
            </RevealItem>

            <RevealItem>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                sx={{ justifyContent: { xs: 'center', md: 'flex-start' } }}
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowDownwardIcon />}
                  onClick={() => scrollTo('#projects')}
                  disableElevation
                >
                  {heroData.ctaProjects}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<MailOutlineIcon />}
                  onClick={() => scrollTo('#contact')}
                >
                  {heroData.ctaContact}
                </Button>
              </Stack>
            </RevealItem>
          </Box>
        </RevealGroup>

        {/* Destaques em números */}
        <RevealGroup
          sx={{
            mt: { xs: 6, md: 8 },
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            overflow: 'hidden',
            bgcolor: 'divider',
            gap: '1px',
          }}
        >
          {stats.map((stat) => (
            <RevealItem
              key={stat.label}
              sx={{
                bgcolor: 'background.paper',
                px: 2,
                py: { xs: 2.5, md: 3 },
                textAlign: 'center',
              }}
            >
              <Typography
                component="p"
                sx={{
                  fontFamily: firaCode.style.fontFamily,
                  fontSize: { xs: '1.75rem', md: '2.25rem' },
                  fontWeight: 600,
                  color: 'primary.main',
                  lineHeight: 1.1,
                }}
              >
                <CountUp value={stat.value} suffix={stat.suffix} />
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'text.secondary', mt: 0.5 }}
              >
                {stat.label}
              </Typography>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Box>
  );
}

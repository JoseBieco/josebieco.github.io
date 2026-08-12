import { Box } from '@mui/material';
import Image from 'next/image';

interface LogoProps {
  size?: number;
}

export default function Logo({ size = 40 }: LogoProps) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative',
        display: 'block'
      }}
    >
      <Image
        src="/images/icon.jpg"
        alt="Logo José Bieco"
        fill
        style={{ objectFit: 'contain' }}
        sizes={`${size}px`}
      />
    </Box>
  );
}

import { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';

type Tone = 'primary' | 'error' | 'warning' | 'info';

interface StatusMessageProps {
  icon: ReactNode;
  /** Short code shown above the title (e.g. "404"). */
  code?: string;
  title: string;
  description: string;
  tone?: Tone;
  /** Call to action and other content shown under the description. */
  children?: ReactNode;
}

/** Full-height centered message used by the error and maintenance pages. */
export default function StatusMessage({ icon, code, title, description, tone = 'primary', children }: StatusMessageProps) {
  return (
    <Stack sx={{ minHeight: '70vh', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 2, px: 2, py: 6 }}>
      <Box
        aria-hidden
        sx={(theme) => ({
          width: 112,
          height: 112,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          fontSize: 48,
          color: theme.palette[tone].main,
          backgroundColor: alpha(theme.palette[tone].main, 0.1),
          outline: `8px solid ${alpha(theme.palette[tone].main, 0.05)}`,
          mb: 1
        })}
      >
        {icon}
      </Box>
      {code && (
        <Typography variant="overline" color={`${tone}.main`} sx={{ fontWeight: 600, letterSpacing: '0.2em' }}>
          {code}
        </Typography>
      )}
      <Typography variant="h2" component="h1">
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480 }}>
        {description}
      </Typography>
      {children && <Box sx={{ mt: 2 }}>{children}</Box>}
    </Stack>
  );
}

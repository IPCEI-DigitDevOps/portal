import { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { alpha } from '@mui/material/styles';

import AuthFooter from './AuthFooter';

/**
 * Page frame for the sign-in flows: soft brand-tinted background,
 * a centered card holding the page content, and the legal footer.
 */
export default function AuthWrapper({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={(theme) => ({
        width: '100%',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        backgroundImage: `radial-gradient(circle at 15% 85%, ${alpha(theme.palette.primary.main, 0.1)} 0, transparent 45%),
          radial-gradient(circle at 85% 10%, ${alpha(theme.palette.info.main, 0.08)} 0, transparent 40%)`
      })}
    >
      <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, py: { xs: 3, md: 6 } }}>
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            maxWidth: 480,
            p: { xs: 3, sm: 4.5 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: (theme) => theme.customShadows.z1
          }}
        >
          {children}
        </Paper>
      </Box>
      <AuthFooter />
    </Box>
  );
}

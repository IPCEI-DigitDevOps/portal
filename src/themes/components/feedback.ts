import { alpha, Components, Theme } from '@mui/material/styles';

import { STATUS_COLORS, tint } from './helpers';

export default function feedback(theme: Theme): Components<Theme> {
  return {
    MuiAlert: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem',
          variants: STATUS_COLORS.map((color) => ({
            props: { variant: 'border', color },
            style: {
              ...tint(theme, color),
              color: theme.palette.text.primary,
              border: `1px solid ${alpha(theme.palette[color].main, 0.4)}`,
              '& .MuiAlert-icon': { color: theme.palette[color].main }
            }
          }))
        },
        icon: { fontSize: '1rem' }
      }
    },
    MuiAlertTitle: {
      styleOverrides: {
        root: { marginBottom: 2, fontWeight: 500 }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: { backgroundImage: 'none' }
      }
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontSize: '1.0625rem', fontWeight: 500 }
      }
    },
    MuiDialogContentText: {
      styleOverrides: {
        root: { fontSize: '0.875rem', color: theme.palette.text.primary }
      }
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          '&:not(.MuiBackdrop-invisible)': { backgroundColor: alpha(theme.palette.grey[900], theme.palette.mode === 'dark' ? 0.6 : 0.45) }
        }
      }
    }
  };
}

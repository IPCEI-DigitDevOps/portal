import { alpha, Components, Theme } from '@mui/material/styles';

import { focusOutline } from './helpers';

export default function surfaces(theme: Theme): Components<Theme> {
  return {
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' }
      }
    },
    MuiCardContent: {
      styleOverrides: {
        root: { padding: 20, '&:last-child': { paddingBottom: 20 } }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { backgroundImage: 'none' }
      }
    },
    MuiPopover: {
      styleOverrides: {
        paper: { boxShadow: theme.customShadows.z1 }
      }
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true, square: true, elevation: 0 },
      styleOverrides: {
        root: {
          border: `1px solid ${theme.palette.divider}`,
          '&:not(:last-of-type)': { borderBottom: 0 },
          '&::before': { display: 'none' },
          '&.Mui-disabled': { backgroundColor: theme.palette.action.disabledBackground }
        }
      }
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          minHeight: 44,
          backgroundColor: alpha(theme.palette.grey[500], 0.06),
          '&.Mui-focusVisible': focusOutline(theme)
        },
        content: { margin: '10px 0' }
      }
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: { padding: 16, borderTop: `1px solid ${theme.palette.divider}` }
      }
    }
  };
}

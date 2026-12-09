import { alpha, Components, Theme } from '@mui/material/styles';

import { focusOutline, STATUS_COLORS, tint } from './helpers';

export default function dataDisplay(theme: Theme): Components<Theme> {
  return {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '&:active': { boxShadow: 'none' },
          '&.Mui-focusVisible': focusOutline(theme),
          variants: [
            { props: { size: 'large' }, style: { height: 40, fontSize: '0.9375rem', borderRadius: 8 } },
            ...STATUS_COLORS.flatMap((color) => [
              { props: { variant: 'light', color }, style: { ...tint(theme, color), border: '1px solid transparent' } },
              {
                props: { variant: 'combined', color },
                style: { ...tint(theme, color), border: `1px solid ${alpha(theme.palette[color].main, 0.5)}` }
              }
            ]),
            // Chips without an explicit color fall back to the neutral palette.
            { props: { variant: 'light', color: 'default' }, style: tint(theme, 'secondary') },
            {
              props: { variant: 'combined', color: 'default' },
              style: { ...tint(theme, 'secondary'), border: `1px solid ${theme.palette.divider}` }
            }
          ]
        }
      }
    },
    MuiBadge: {
      styleOverrides: {
        badge: {
          variants: STATUS_COLORS.map((color) => ({
            props: { variant: 'light', color },
            style: tint(theme, color)
          }))
        }
      }
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { color: theme.palette.background.paper, fontSize: '0.75rem' }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            color: theme.palette.primary.main,
            '& .MuiListItemIcon-root': { color: theme.palette.primary.main }
          }
        }
      }
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: { minWidth: 28, color: theme.palette.text.primary }
      }
    },
    MuiTypography: {
      styleOverrides: {
        gutterBottom: { marginBottom: 8 }
      }
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 6, borderRadius: 999 },
        bar: { borderRadius: 999 }
      }
    }
  };
}

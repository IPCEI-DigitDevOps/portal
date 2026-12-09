import { alpha, Components, Theme } from '@mui/material/styles';

import { focusOutline, STATUS_COLORS } from './helpers';

export default function navigation(theme: Theme): Components<Theme> {
  return {
    MuiTabs: {
      styleOverrides: {
        vertical: { overflow: 'visible' }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 44,
          color: theme.palette.text.primary,
          borderRadius: 6,
          '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.06), color: theme.palette.primary.main },
          '&.Mui-focusVisible': focusOutline(theme)
        }
      }
    },
    MuiPagination: {
      defaultProps: { shape: 'rounded' },
      styleOverrides: {
        ul: { rowGap: 6 }
      }
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': focusOutline(theme),
          variants: [
            // Extra colors for the default text/outlined variants.
            ...STATUS_COLORS.filter((c) => c !== 'primary' && c !== 'secondary').map((color) => ({
              props: { color: color as 'standard' },
              style: {
                '&.Mui-selected': {
                  backgroundColor: alpha(theme.palette[color].main, 0.12),
                  color: theme.palette[color].main,
                  '&:hover': { backgroundColor: alpha(theme.palette[color].main, 0.2) }
                }
              }
            })),
            ...STATUS_COLORS.flatMap((color) => [
              {
                props: { variant: 'contained' as 'text', color: color as 'standard' },
                style: {
                  '&.Mui-selected': {
                    backgroundColor: theme.palette[color].main,
                    color: theme.palette[color].contrastText,
                    '&:hover': { backgroundColor: theme.palette[color].dark }
                  }
                }
              },
              {
                props: { variant: 'combined' as 'text', color: color as 'standard' },
                style: {
                  border: `1px solid ${theme.palette.divider}`,
                  '&.Mui-selected': {
                    backgroundColor: theme.palette[color].main,
                    borderColor: theme.palette[color].main,
                    color: theme.palette[color].contrastText,
                    '&:hover': { backgroundColor: theme.palette[color].dark }
                  }
                }
              }
            ])
          ]
        }
      }
    }
  };
}

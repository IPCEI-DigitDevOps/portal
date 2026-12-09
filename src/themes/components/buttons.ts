import { alpha, Components, Theme } from '@mui/material/styles';

import { focusOutline, STATUS_COLORS, tint } from './helpers';

export default function buttons(theme: Theme): Components<Theme> {
  return {
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': { cursor: 'not-allowed', pointerEvents: 'auto' }
        }
      }
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 6,
          '&.Mui-focusVisible': focusOutline(theme),
          '&.MuiButton-loading': { pointerEvents: 'none' },
          variants: [
            {
              props: { size: 'extraSmall' },
              style: { minWidth: 48, padding: '2px 8px', fontSize: '0.75rem' }
            },
            ...STATUS_COLORS.flatMap((color) => [
              {
                props: { variant: 'light', color },
                style: {
                  ...tint(theme, color),
                  '&:hover': { backgroundColor: alpha(theme.palette[color].main, 0.24) }
                }
              },
              {
                props: { variant: 'dashed', color },
                style: {
                  ...tint(theme, color),
                  border: `1px dashed ${theme.palette[color].main}`,
                  '&:hover': { borderStyle: 'solid' }
                }
              },
              {
                props: { variant: 'shadow', color },
                style: {
                  backgroundColor: theme.palette[color].main,
                  color: theme.palette[color].contrastText,
                  boxShadow: theme.customShadows[`${color}Button`],
                  '&:hover': { backgroundColor: theme.palette[color].dark, boxShadow: 'none' }
                }
              }
            ]),
            {
              props: { variant: 'dashed' },
              style: { '&.Mui-disabled': { borderColor: theme.palette.divider } }
            }
          ]
        }
      }
    },
    MuiButtonGroup: {
      defaultProps: { disableElevation: true }
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '&.Mui-focusVisible': focusOutline(theme)
        }
      }
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': focusOutline(theme),
          '&.Mui-disabled': { borderColor: theme.palette.divider, color: theme.palette.text.disabled }
        }
      }
    },
    MuiFab: {
      styleOverrides: {
        root: {
          boxShadow: theme.customShadows.z1,
          '&.Mui-focusVisible': focusOutline(theme)
        }
      }
    },
    MuiLink: {
      defaultProps: { underline: 'hover' }
    }
  };
}

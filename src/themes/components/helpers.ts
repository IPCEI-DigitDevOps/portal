import { alpha, Theme } from '@mui/material/styles';

import { StatusColor } from 'types/theme';

export const STATUS_COLORS: StatusColor[] = ['primary', 'secondary', 'error', 'warning', 'info', 'success'];

/** Keyboard focus outline shared by interactive controls. */
export const focusOutline = (theme: Theme, color: StatusColor = 'primary') => ({
  outline: `2px solid ${alpha(theme.palette[color].main, 0.6)}`,
  outlineOffset: 2
});

/** Subtle tinted surface for a palette color, readable in both modes. */
export const tint = (theme: Theme, color: StatusColor) => ({
  backgroundColor: theme.palette.mode === 'dark' ? alpha(theme.palette[color].main, 0.16) : theme.palette[color].lighter,
  color: theme.palette.mode === 'dark' ? theme.palette[color].light : theme.palette[color].dark
});

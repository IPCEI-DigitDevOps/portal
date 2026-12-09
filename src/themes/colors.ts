import { SimplePaletteColorOptions } from '@mui/material/styles';

import { ThemeMode } from 'config';
import { GreyScale } from 'types/theme';

/**
 * Neutral scales for light and dark mode. In dark mode the scale is inverted, so
 * "low" keys (0–200) stay the surface/background end and "high" keys (700–900) stay
 * the text end in both modes.
 */
const LIGHT_GREYS: GreyScale = {
  0: '#ffffff',
  50: '#fafbfc',
  100: '#f4f5f7',
  200: '#e9ebef',
  300: '#d9dde3',
  400: '#bfc5ce',
  500: '#98a0ac',
  600: '#6c7480',
  700: '#4a515c',
  800: '#2e333b',
  900: '#191c21',
  A50: '#f6f7f9',
  A100: '#eff1f4',
  A200: '#e3e6eb',
  A400: '#b3b9c3',
  A700: '#5b626d',
  A800: '#e7eaee'
};

const DARK_GREYS: GreyScale = {
  0: '#14161a',
  50: '#181b1f',
  100: '#1e2126',
  200: '#272b31',
  300: '#32373e',
  400: '#474d56',
  500: '#6e7580',
  600: '#9aa1ab',
  700: '#bcc1c9',
  800: '#d8dbe0',
  900: '#eef0f2',
  A50: '#16191d',
  A100: '#23272d',
  A200: '#2c3138',
  A400: '#4f5660',
  A700: '#adb3bc',
  A800: '#2a2e35'
};

export function greyScale(mode: ThemeMode): GreyScale {
  return mode === ThemeMode.DARK ? DARK_GREYS : LIGHT_GREYS;
}

/**
 * Builds a full palette color from a 10-step ramp ordered light → dark
 * (the order used by `@ant-design/colors`).
 */
export function rampToColor(ramp: string[], contrastText: string): SimplePaletteColorOptions {
  return {
    lighter: ramp[0],
    100: ramp[1],
    200: ramp[2],
    light: ramp[3],
    400: ramp[4],
    main: ramp[5],
    dark: ramp[6],
    700: ramp[7],
    darker: ramp[8],
    900: ramp[9],
    contrastText
  };
}

/** Builds the neutral "secondary" palette color from the grey scale. */
export function secondaryFromGreys(greys: GreyScale): SimplePaletteColorOptions {
  return {
    lighter: greys[100],
    100: greys[100],
    200: greys[200],
    light: greys[300],
    400: greys[400],
    main: greys[500],
    600: greys[600],
    dark: greys[700],
    800: greys[800],
    darker: greys[900],
    A100: greys.A100,
    A200: greys.A200,
    A300: greys.A400,
    contrastText: greys[0]
  };
}

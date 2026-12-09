import { alpha, PaletteOptions } from '@mui/material/styles';
import { presetDarkPalettes, presetPalettes } from '@ant-design/colors';

import { ThemeMode } from 'config';
import BrandTheme from './theme-config';

/**
 * Builds the MUI palette for the given mode from the active brand
 * (selected at build time through `src/themes/theme-config.ts`).
 */
export default function buildPalette(mode: ThemeMode): PaletteOptions {
  const dark = mode === ThemeMode.DARK;
  const brand = BrandTheme(dark ? presetDarkPalettes : presetPalettes, mode);
  const greys = brand.grey;

  return {
    ...brand,
    mode,
    common: { black: '#000000', white: '#ffffff' },
    text: dark
      ? { primary: alpha(greys[900], 0.92), secondary: alpha(greys[900], 0.64), disabled: alpha(greys[900], 0.4) }
      : { primary: greys[900], secondary: greys[600], disabled: greys[400] },
    action: { disabled: greys[300] },
    divider: dark ? alpha(greys[900], 0.1) : greys[200],
    background: {
      paper: dark ? greys[100] : greys[0],
      default: dark ? greys[0] : greys.A50
    }
  };
}

import { SimplePaletteColorOptions } from '@mui/material/styles';

/** Keys of the neutral (grey) scale used across the portal. */
export type GreyKey =
  | '0'
  | '50'
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900'
  | 'A50'
  | 'A100'
  | 'A200'
  | 'A400'
  | 'A700'
  | 'A800';

export type GreyScale = Record<GreyKey, string>;

/**
 * Colors a brand provides to the theme. Every brand theme function returns this shape
 * (see `src/brands/*`), and `src/themes/palette.ts` turns it into the MUI palette.
 */
export interface PaletteThemeProps {
  primary: SimplePaletteColorOptions;
  secondary: SimplePaletteColorOptions;
  error: SimplePaletteColorOptions;
  warning: SimplePaletteColorOptions;
  info: SimplePaletteColorOptions;
  success: SimplePaletteColorOptions;
  grey: GreyScale;
}

/** Status colors that have a full shade ramp in the palette. */
export type StatusColor = 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';

/**
 * Extra shadows exposed on `theme.customShadows`.
 * Shared with the federated micro-frontends, so the key set must stay stable.
 *  - `z1`: low card / popover elevation
 *  - `<color>`: focus ring in that color
 *  - `<color>Button`: soft shadow under a filled control in that color
 */
export interface CustomShadowProps {
  button: string;
  text: string;
  z1: string;
  primary: string;
  primaryButton: string;
  secondary: string;
  secondaryButton: string;
  error: string;
  errorButton: string;
  warning: string;
  warningButton: string;
  info: string;
  infoButton: string;
  success: string;
  successButton: string;
  grey: string;
  greyButton: string;
}

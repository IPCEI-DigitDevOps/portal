import { alpha, Palette } from '@mui/material/styles';

import { CustomShadowProps } from 'types/theme';

const ring = (color: string) => `0 0 0 3px ${alpha(color, 0.22)}`;
const lift = (color: string) => `0 3px 10px -2px ${alpha(color, 0.45)}`;

export default function buildCustomShadows(palette: Palette): CustomShadowProps {
  const dark = palette.mode === 'dark';
  const neutral = palette.grey[500];

  return {
    button: dark ? `0 1px 2px ${alpha('#000', 0.4)}` : `0 1px 2px ${alpha(palette.grey[900], 0.06)}`,
    text: `0 1px 0 ${alpha('#000', dark ? 0.4 : 0.08)}`,
    z1: dark
      ? `0 1px 2px ${alpha('#000', 0.5)}, 0 4px 12px ${alpha('#000', 0.35)}`
      : `0 1px 2px ${alpha(palette.grey[900], 0.05)}, 0 4px 12px ${alpha(palette.grey[900], 0.06)}`,
    primary: ring(palette.primary.main),
    primaryButton: lift(palette.primary.main),
    secondary: ring(palette.secondary.main),
    secondaryButton: lift(palette.secondary.main),
    error: ring(palette.error.main),
    errorButton: lift(palette.error.main),
    warning: ring(palette.warning.main),
    warningButton: lift(palette.warning.main),
    info: ring(palette.info.main),
    infoButton: lift(palette.info.main),
    success: ring(palette.success.main),
    successButton: lift(palette.success.main),
    grey: ring(neutral),
    greyButton: lift(neutral)
  };
}

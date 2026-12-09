import { PalettesProps } from '@ant-design/colors';

import { ThemeMode } from 'config';
import { greyScale, rampToColor, secondaryFromGreys } from 'themes/colors';
import { PaletteThemeProps } from 'types/theme';

type PresetName = keyof PalettesProps & string;

export interface BrandColorNames {
  primary: PresetName;
  error?: PresetName;
  warning?: PresetName;
  info?: PresetName;
  success?: PresetName;
}

const WHITE = '#ffffff';
const DARK_TEXT = 'rgba(0, 0, 0, 0.87)';

/**
 * Builds a brand's palette from named `@ant-design/colors` presets.
 * `colors` is the light or dark preset set, chosen by the caller for the current mode.
 */
export function brandPalette(colors: PalettesProps, mode: ThemeMode, names: BrandColorNames): PaletteThemeProps {
  const greys = greyScale(mode);

  return {
    primary: rampToColor(colors[names.primary], WHITE),
    secondary: secondaryFromGreys(greys),
    error: rampToColor(colors[names.error ?? 'red'], WHITE),
    warning: rampToColor(colors[names.warning ?? 'gold'], DARK_TEXT),
    info: rampToColor(colors[names.info ?? 'cyan'], WHITE),
    success: rampToColor(colors[names.success ?? 'green'], WHITE),
    grey: greys
  };
}

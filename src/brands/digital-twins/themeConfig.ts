import { PalettesProps } from '@ant-design/colors';

import { ThemeMode } from 'config';
import { DigitalTwinsThemeProps } from 'brands/types/themeTypes';
import DigitalTwinsTheme from '../themes/digitalTwinsTheme';

export default function ThemeConfig(colors: PalettesProps, mode: ThemeMode): DigitalTwinsThemeProps {
  return DigitalTwinsTheme(colors, mode);
}

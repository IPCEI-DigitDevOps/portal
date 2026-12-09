import { PalettesProps } from '@ant-design/colors';

import { ThemeMode } from 'config';
import { DigitalTwinsThemeProps, TopologyPalette } from 'brands/types/themeTypes';
import { brandPalette } from './brandPalette';

const LIGHT_TOPOLOGY: TopologyPalette = {
  fragment: {
    pending: '#e0e0e0',
    deploying: '#bbdefb',
    ready: '#cdebce',
    failed: '#ffcdd2',
    deleting: '#fff3cd',
    unknown: '#e0e0e0'
  },
  dashboard: { background: '#e8eaf6', border: '#9fa8da', borderDefault: '#b7c0f3' },
  widget: { background: '#fff3e0', border: '#ffb74d' },
  healthDot: { green: '#22c55e', yellow: '#f59e0b', red: '#ef4444', unknown: '#9ca3af' },
  node: { unknown: '#e0e0e0' }
};

const DARK_TOPOLOGY: TopologyPalette = {
  fragment: {
    pending: '#424242',
    deploying: '#0d47a1',
    ready: '#1b5e20',
    failed: '#b71c1c',
    deleting: '#e65100',
    unknown: '#424242'
  },
  dashboard: { background: '#121b65', border: '#2b377a', borderDefault: '#49579e' },
  widget: { background: '#5d4037', border: '#ffb74d' },
  healthDot: { green: '#22c55e', yellow: '#f59e0b', red: '#ef4444', unknown: '#9ca3af' },
  node: { unknown: '#424242' }
};

/** Digital Twins brand: orange primary plus the topology colors used by the twin views. */
export default function ThemeConfig(colors: PalettesProps, mode: ThemeMode): DigitalTwinsThemeProps {
  return {
    ...brandPalette(colors, mode, { primary: 'orange' }),
    topology: { ...(mode === ThemeMode.DARK ? DARK_TOPOLOGY : LIGHT_TOPOLOGY) }
  };
}

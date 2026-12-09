// Module augmentation for MUI: extra palette shades, custom shadows and the extra
// component variants/sizes/colors the portal (and its federated apps) rely on.
import '@mui/material/styles';
import '@mui/material/Alert';
import '@mui/material/Badge';
import '@mui/material/Button';
import '@mui/material/Checkbox';
import '@mui/material/Chip';
import '@mui/material/Pagination';
import '@mui/material/Radio';
import '@mui/material/Slider';
import '@mui/material/Switch';

import { CustomShadowProps } from 'types/theme';
import { TopologyPalette } from 'brands/types/themeTypes';

interface ShadeKeys {
  0?: string;
  50?: string;
  100?: string;
  200?: string;
  300?: string;
  400?: string;
  500?: string;
  600?: string;
  700?: string;
  800?: string;
  900?: string;
  A50?: string;
  A100?: string;
  A200?: string;
  A300?: string;
  A400?: string;
  A700?: string;
  A800?: string;
}

declare module '@mui/material/styles' {
  interface Theme {
    customShadows: CustomShadowProps;
  }
  interface ThemeOptions {
    customShadows?: CustomShadowProps;
  }

  interface SimplePaletteColorOptions extends ShadeKeys {
    lighter?: string;
    darker?: string;
  }
  interface PaletteColor extends ShadeKeys {
    lighter: string;
    darker: string;
  }

  interface Color {
    0?: string;
    A50?: string;
    A800?: string;
  }

  interface Palette {
    topology?: TopologyPalette;
  }
  interface PaletteOptions {
    topology?: TopologyPalette;
  }
}

declare module '@mui/material/Alert' {
  interface AlertPropsColorOverrides {
    primary: true;
    secondary: true;
  }
  interface AlertPropsVariantOverrides {
    border: true;
  }
}

declare module '@mui/material/Badge' {
  interface BadgePropsVariantOverrides {
    light: true;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
    shadow: true;
    light: true;
  }
  interface ButtonPropsSizeOverrides {
    extraSmall: true;
  }
}

declare module '@mui/material/Checkbox' {
  interface CheckboxPropsSizeOverrides {
    large: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    light: true;
    combined: true;
  }
  interface ChipPropsSizeOverrides {
    large: true;
  }
}

declare module '@mui/material/Pagination' {
  interface PaginationPropsColorOverrides {
    error: true;
    success: true;
    warning: true;
    info: true;
  }
  interface PaginationPropsVariantOverrides {
    contained: true;
    combined: true;
  }
}

declare module '@mui/material/Radio' {
  interface RadioPropsSizeOverrides {
    large: true;
  }
}

declare module '@mui/material/Slider' {
  interface SliderPropsColorOverrides {
    error: true;
    success: true;
    warning: true;
    info: true;
  }
}

declare module '@mui/material/Switch' {
  interface SwitchPropsSizeOverrides {
    large: true;
  }
}

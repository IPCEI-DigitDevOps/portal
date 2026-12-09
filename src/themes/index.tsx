import { ReactNode, useMemo } from 'react';

import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, StyledEngineProvider, Theme, ThemeProvider } from '@mui/material/styles';
import merge from 'lodash-es/merge';

import useConfig from 'hooks/useConfig';
import buildPalette from './palette';
import buildTypography from './typography';
import buildCustomShadows from './customShadows';
import buttons from './components/buttons';
import inputs from './components/inputs';
import dataDisplay from './components/dataDisplay';
import feedback from './components/feedback';
import surfaces from './components/surfaces';
import navigation from './components/navigation';
import tables from './components/tables';

function buildTheme(base: Theme): Theme {
  base.components = merge(
    {},
    buttons(base),
    inputs(base),
    dataDisplay(base),
    feedback(base),
    surfaces(base),
    navigation(base),
    tables(base)
  );
  return base;
}

/** Provides the portal theme (palette from the active brand, light or dark mode). */
export default function ThemeCustomization({ children }: { children: ReactNode }) {
  const { mode, fontFamily } = useConfig();

  const theme = useMemo(() => {
    const palette = createTheme({ palette: buildPalette(mode) }).palette;

    return buildTheme(
      createTheme({
        breakpoints: { values: { xs: 0, mb: 475, sm: 600, md: 900, lg: 1200, xl: 1536 } },
        palette: buildPalette(mode),
        shape: { borderRadius: 6 },
        typography: buildTypography(fontFamily),
        mixins: { toolbar: { minHeight: 60 } },
        customShadows: buildCustomShadows(palette)
      })
    );
  }, [mode, fontFamily]);

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </StyledEngineProvider>
  );
}

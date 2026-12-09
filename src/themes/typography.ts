import { TypographyVariantsOptions } from '@mui/material/styles';

/** Compact, dashboard-oriented type scale. */
export default function buildTypography(fontFamily: string): TypographyVariantsOptions {
  return {
    fontFamily,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: { fontWeight: 600, fontSize: '2.25rem', lineHeight: 1.25 },
    h2: { fontWeight: 600, fontSize: '1.75rem', lineHeight: 1.3 },
    h3: { fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.33 },
    h4: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 },
    h5: { fontWeight: 600, fontSize: '1.0625rem', lineHeight: 1.45 },
    h6: { fontWeight: 500, fontSize: '0.9375rem', lineHeight: 1.5 },
    subtitle1: { fontWeight: 600, fontSize: '0.875rem', lineHeight: 1.55 },
    subtitle2: { fontWeight: 500, fontSize: '0.8125rem', lineHeight: 1.55 },
    body1: { fontSize: '0.875rem', lineHeight: 1.6 },
    body2: { fontSize: '0.8125rem', lineHeight: 1.6 },
    caption: { fontWeight: 400, fontSize: '0.75rem', lineHeight: 1.5 },
    overline: { fontSize: '0.75rem', lineHeight: 1.6, letterSpacing: '0.06em' },
    button: { fontWeight: 500, textTransform: 'none' }
  };
}

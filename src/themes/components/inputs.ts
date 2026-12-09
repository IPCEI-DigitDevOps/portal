import { alpha, Components, Theme } from '@mui/material/styles';

import { STATUS_COLORS } from './helpers';

/** Selection controls accept `size="large"` and the `size-small|medium|large` class names. */
const CONTROL_ICON_SIZES = { small: '1.125rem', medium: '1.375rem', large: '1.625rem' };

const controlSizes = {
  '&.size-small .MuiSvgIcon-root': { fontSize: CONTROL_ICON_SIZES.small },
  '&.size-medium .MuiSvgIcon-root': { fontSize: CONTROL_ICON_SIZES.medium },
  '&.size-large .MuiSvgIcon-root': { fontSize: CONTROL_ICON_SIZES.large },
  variants: [{ props: { size: 'large' as const }, style: { '& .MuiSvgIcon-root': { fontSize: CONTROL_ICON_SIZES.large } } }]
};

export default function inputs(theme: Theme): Components<Theme> {
  const dark = theme.palette.mode === 'dark';

  return {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: dark ? theme.palette.grey[400] : theme.palette.grey[300] },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.light },
          '&.Mui-focused': { boxShadow: theme.customShadows.primary },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 1 },
          '&.Mui-error.Mui-focused': { boxShadow: theme.customShadows.error },
          variants: STATUS_COLORS.filter((c) => c !== 'primary').map((color) => ({
            props: { color: color as 'secondary' },
            style: {
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette[color].light },
              '&.Mui-focused': { boxShadow: theme.customShadows[color] }
            }
          }))
        },
        input: { padding: '10px 12px' },
        inputSizeSmall: { padding: '7px 10px' },
        multiline: { padding: 0 },
        inputMultiline: { padding: '10px 12px' }
      }
    },
    MuiInputBase: {
      styleOverrides: {
        sizeSmall: { fontSize: '0.8125rem' }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { color: theme.palette.text.secondary },
        outlined: {
          transform: 'translate(12px, 10px) scale(1)',
          '&.MuiInputLabel-sizeSmall': { transform: 'translate(10px, 7px) scale(1)' },
          '&.MuiInputLabel-shrink': {
            transform: 'translate(12px, -8px) scale(0.75)',
            padding: '0 4px',
            marginLeft: -4,
            backgroundColor: theme.palette.background.paper
          }
        }
      }
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: { marginLeft: 0, marginTop: 4 }
      }
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': { padding: '3px 8px' },
          '& .MuiOutlinedInput-root.MuiInputBase-sizeSmall': { padding: '2px 6px' }
        },
        popupIndicator: { width: 'auto', height: 'auto' },
        clearIndicator: { width: 'auto', height: 'auto' }
      }
    },
    MuiCheckbox: {
      defaultProps: { className: 'size-small' },
      styleOverrides: {
        root: { color: theme.palette.secondary.light, ...controlSizes }
      }
    },
    MuiRadio: {
      defaultProps: { className: 'size-small' },
      styleOverrides: {
        root: { color: theme.palette.secondary.light, ...controlSizes }
      }
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { size: 'large' },
              style: {
                width: 70,
                height: 42,
                '& .MuiSwitch-switchBase': { padding: 12 },
                '& .MuiSwitch-switchBase.Mui-checked': { transform: 'translateX(28px)' },
                '& .MuiSwitch-thumb': { width: 18, height: 18 }
              }
            }
          ]
        },
        track: { opacity: 1, backgroundColor: theme.palette.grey[400] },
        switchBase: {
          '&.Mui-checked + .MuiSwitch-track': { opacity: 1 },
          '&.Mui-disabled + .MuiSwitch-track': { opacity: 0.4 }
        }
      }
    },
    MuiSlider: {
      styleOverrides: {
        rail: { opacity: 1, backgroundColor: alpha(theme.palette.grey[500], 0.3) },
        valueLabel: { backgroundColor: theme.palette.grey[700], borderRadius: 4 }
      }
    }
  };
}

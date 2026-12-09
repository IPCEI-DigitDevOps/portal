import { ReactNode, Ref } from 'react';

import MuiIconButton, { IconButtonProps } from '@mui/material/IconButton';
import { alpha, styled, Theme } from '@mui/material/styles';

export type IconButtonVariant = 'contained' | 'light' | 'outlined' | 'dashed' | 'text' | 'shadow';
export type IconButtonShape = 'rounded' | 'square';

export interface ExtendedIconButtonProps extends IconButtonProps {
  /** `rounded` renders a circle, `square` (default) a rounded square. */
  shape?: IconButtonShape;
  variant?: IconButtonVariant;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

type PaletteKey = 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';

function paletteKey(color: IconButtonProps['color']): PaletteKey | null {
  return color && color !== 'default' && color !== 'inherit' ? (color as PaletteKey) : null;
}

function variantStyles(theme: Theme, variant: IconButtonVariant, color: IconButtonProps['color']) {
  const key = paletteKey(color);
  const main = key ? theme.palette[key].main : theme.palette.text.secondary;
  const dark = key ? theme.palette[key].dark : theme.palette.text.primary;
  const contrast = key ? theme.palette[key].contrastText : theme.palette.background.paper;
  const disabled = {
    '&.Mui-disabled': {
      color: theme.palette.text.disabled,
      backgroundColor: variant === 'text' ? 'transparent' : theme.palette.action.disabledBackground,
      borderColor: theme.palette.divider
    }
  };

  switch (variant) {
    case 'contained':
    case 'shadow':
      return {
        color: contrast,
        backgroundColor: main,
        ...(variant === 'shadow' && key && { boxShadow: theme.customShadows[`${key}Button`] }),
        '&:hover': { backgroundColor: dark },
        ...disabled
      };
    case 'light':
      return {
        color: main,
        backgroundColor: alpha(main, 0.12),
        '&:hover': { backgroundColor: alpha(main, 0.22) },
        ...disabled
      };
    case 'outlined':
    case 'dashed':
      return {
        color: main,
        border: `1px ${variant === 'dashed' ? 'dashed' : 'solid'} ${alpha(main, 0.6)}`,
        backgroundColor: variant === 'dashed' ? alpha(main, 0.06) : 'transparent',
        '&:hover': { backgroundColor: alpha(main, 0.1), borderColor: main },
        ...disabled
      };
    default:
      return {
        color: main,
        '&:hover': { backgroundColor: alpha(main, 0.08) }
      };
  }
}

const StyledIconButton = styled(MuiIconButton, {
  shouldForwardProp: (prop) => prop !== 'shape' && prop !== 'variant'
})<{ shape: IconButtonShape; variant: IconButtonVariant }>(({ theme, shape, variant, color }) => ({
  borderRadius: shape === 'rounded' ? '50%' : theme.shape.borderRadius,
  ...variantStyles(theme, variant, color)
}));

/** MUI IconButton with extra visual variants (`light`, `contained`, `outlined`, …) and shapes. */
export default function IconButton({
  variant = 'text',
  shape = 'square',
  color = 'primary',
  children,
  ...others
}: ExtendedIconButtonProps) {
  return (
    <StyledIconButton variant={variant} shape={shape} color={color} {...others}>
      {children}
    </StyledIconButton>
  );
}

import { CSSProperties, ReactNode, Ref } from 'react';

import Card, { CardProps } from '@mui/material/Card';
import CardContent, { CardContentProps } from '@mui/material/CardContent';
import CardHeader, { CardHeaderProps } from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { SxProps, Theme } from '@mui/material/styles';

export interface MainCardProps extends Omit<CardProps, 'title' | 'content'> {
  /** Draw a thin outline (default `true`). */
  border?: boolean;
  /** Elevate the card on hover (and at rest when it has no border). */
  boxShadow?: boolean;
  /** Custom CSS box-shadow used instead of the theme's card shadow. */
  shadow?: string;
  children?: ReactNode;
  title?: ReactNode;
  subheader?: ReactNode;
  /** Action area at the right of the header. */
  secondary?: CardHeaderProps['action'];
  /** Render the title with a larger heading style. */
  darkTitle?: boolean;
  /** Divider between header and body (default `true`). */
  divider?: boolean;
  /** Wrap children in padded CardContent (default `true`). */
  content?: boolean;
  contentSX?: CardContentProps['sx'];
  /** Center the card in the viewport, for use inside a Modal. */
  modal?: boolean;
  style?: CSSProperties;
  /** Kept for API compatibility; code highlighting is not supported. */
  codeHighlight?: boolean;
  codeString?: string;
  ref?: Ref<HTMLDivElement>;
}

const modalSx: SxProps<Theme> = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: 'calc(100% - 32px)', sm: 600, md: 760 },
  maxHeight: 'calc(100vh - 64px)',
  display: 'flex',
  flexDirection: 'column',
  '& .MuiCardContent-root': { overflowY: 'auto', minHeight: 0 }
};

/** General-purpose card used across the portal. */
export default function MainCard({
  border = true,
  boxShadow,
  shadow,
  children,
  title,
  subheader,
  secondary,
  darkTitle,
  divider = true,
  content = true,
  contentSX,
  modal = false,
  elevation = 0,
  sx,
  codeHighlight,
  codeString,
  ref,
  ...others
}: MainCardProps) {
  const header = title ? (
    <CardHeader
      title={darkTitle ? <Typography variant="h4">{title}</Typography> : title}
      subheader={subheader}
      action={secondary}
      slotProps={{ title: { variant: darkTitle ? undefined : 'subtitle1' } }}
      sx={{ px: 2.5, py: 2, '& .MuiCardHeader-action': { alignSelf: 'center', m: 0 } }}
    />
  ) : null;

  return (
    <Card
      ref={ref}
      elevation={elevation}
      {...others}
      sx={[
        (theme) => {
          const restingShadow = shadow ?? theme.customShadows.z1;
          const darkMode = theme.palette.mode === 'dark';
          return {
            position: 'relative',
            borderRadius: 2,
            border: border ? '1px solid' : 'none',
            borderColor: 'divider',
            boxShadow: (boxShadow && !border) || darkMode ? restingShadow : 'none',
            transition: theme.transitions.create('box-shadow', { duration: theme.transitions.duration.shorter }),
            ...(boxShadow && { '&:hover': { boxShadow: restingShadow } }),
            ...(codeHighlight && { '& pre': { m: 0, p: 1.5, borderRadius: 1, overflowX: 'auto', fontSize: '0.75rem' } })
          };
        },
        ...(modal ? [modalSx] : []),
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {header}
      {header && divider && <Divider />}
      {content ? <CardContent sx={contentSX}>{children}</CardContent> : children}
    </Card>
  );
}

import { Link, To } from 'react-router-dom';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import { LinkProps } from '@mui/material/Link';

import Logo from 'assets/logo/Logo';
import { APP_DEFAULT_PATH } from 'config';

export interface LogoProps extends LinkProps {
  to?: To;
}

/** Square brand mark linking to the start page. */
export default function MainLogo({ to = '/', ...rest }: LogoProps) {
  return (
    <ButtonBase disableRipple component={Link} to={to || APP_DEFAULT_PATH} aria-label="home" {...rest}>
      <Box sx={{ width: { xs: 28, md: 32 }, height: { xs: 28, md: 32 } }}>
        <Logo width="100%" height="100%" />
      </Box>
    </ButtonBase>
  );
}

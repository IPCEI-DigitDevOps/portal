import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { Theme } from '@mui/material/styles';
import { MenuOutlined } from '@ant-design/icons';

import AnimateButton from 'components/@extended/AnimateButton';
import LogoBanner from 'components/logo/LogoBanner';
import MainLogo from 'components/logo/MainLogo';
import LanguageMenu from 'layout/dashboard/header/LanguageMenu';
import { routePaths } from 'routes/routePaths';
import useAuth from 'sections/auth/hooks/useAuth';

interface NavLink {
  to: string;
  label: string;
  color: 'primary' | 'secondary';
}

/** Header of the public pages: logo, language picker and sign-in / dashboard links. */
export default function Header() {
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth();
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'));
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const links: NavLink[] = isLoggedIn
    ? [{ to: routePaths.dashboard.portal.main, label: t('shell.landing.dashboard'), color: 'primary' }]
    : [
        { to: routePaths.auth.login, label: t('shell.landing.login'), color: 'primary' },
        { to: routePaths.auth.register, label: t('shell.landing.register'), color: 'secondary' }
      ];

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={(theme) => ({
        bgcolor: scrolled ? 'background.paper' : 'transparent',
        boxShadow: scrolled ? theme.customShadows.z1 : 'none',
        transition: theme.transitions.create(['background-color', 'box-shadow'])
      })}
    >
      <Container maxWidth={false}>
        <Toolbar disableGutters sx={{ gap: 2, justifyContent: 'space-between' }}>
          {isMobile ? <MainLogo /> : <LogoBanner />}

          <Stack direction="row" sx={{ alignItems: 'center', gap: { xs: 0.5, md: 1.5 } }}>
            {!isMobile && (
              <Button component={RouterLink} to="/" color="secondary">
                {t('home')}
              </Button>
            )}
            <LanguageMenu />
            {isMobile ? (
              <>
                <IconButton
                  onClick={(event) => setMenuAnchor(event.currentTarget)}
                  aria-label={t('shell.landing.menu')}
                  aria-haspopup="menu"
                  aria-expanded={Boolean(menuAnchor)}
                >
                  <MenuOutlined />
                </IconButton>
                <Menu
                  anchorEl={menuAnchor}
                  open={Boolean(menuAnchor)}
                  onClose={() => setMenuAnchor(null)}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  slotProps={{ paper: { sx: { mt: 1, minWidth: 200 } } }}
                >
                  {links.map((link) => (
                    <MenuItem key={link.to} component={RouterLink} to={link.to} onClick={() => setMenuAnchor(null)}>
                      {link.label}
                    </MenuItem>
                  ))}
                  <MenuItem component={RouterLink} to="/" onClick={() => setMenuAnchor(null)}>
                    {t('home')}
                  </MenuItem>
                </Menu>
              </>
            ) : (
              links.map((link) => (
                <AnimateButton key={link.to}>
                  <Button component={RouterLink} to={link.to} variant="contained" color={link.color}>
                    {link.label}
                  </Button>
                </AnimateButton>
              ))
            )}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

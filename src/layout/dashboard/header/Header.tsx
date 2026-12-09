import { useTranslation } from 'react-i18next';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Theme } from '@mui/material/styles';
import { MenuOutlined } from '@ant-design/icons';

import LogoBanner from 'components/logo/LogoBanner';
import MainLogo from 'components/logo/MainLogo';
import { useMenuMaster } from 'contexts/MenuMasterContext';
import AccountMenu from './AccountMenu';
import FullscreenToggle from './FullscreenToggle';
import LanguageMenu from './LanguageMenu';
import OrgSwitch from './OrgSwitch';

/** Top bar spanning the full width above the drawer: menu toggle, logo and user controls. */
export default function Header() {
  const { t } = useTranslation();
  const { menuMaster, handlerDrawerOpen } = useMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;
  const isDesktop = useMediaQuery((theme: Theme) => theme.breakpoints.up('lg'));
  const isSmall = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={(theme) => ({
        zIndex: theme.zIndex.drawer + 1,
        borderBottom: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper'
      })}
    >
      <Toolbar sx={{ gap: 1, px: { xs: 1.5, sm: 2 } }}>
        <IconButton
          edge="start"
          onClick={() => handlerDrawerOpen(!drawerOpen)}
          aria-label={drawerOpen ? t('shell.header.closeMenu') : t('shell.header.openMenu')}
          aria-expanded={drawerOpen}
        >
          <MenuOutlined />
        </IconButton>
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 'auto' }}>{isSmall ? <MainLogo /> : <LogoBanner />}</Box>
        <Stack direction="row" sx={{ alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
          <LanguageMenu />
          <OrgSwitch />
          <AccountMenu showName={isDesktop} />
          {isDesktop && <FullscreenToggle />}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

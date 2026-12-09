import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Theme } from '@mui/material/styles';

import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from 'config';
import { useMenuMaster } from 'contexts/MenuMasterContext';
import DrawerUser from './DrawerUser';
import Navigation from './navigation/Navigation';

function DrawerBody({ compact }: { compact: boolean }) {
  return (
    <>
      {/* Space for the app bar, which spans the full width above the drawer. */}
      <Toolbar />
      <Box sx={{ flexGrow: 1, overflowY: 'auto', overflowX: 'hidden', py: 1, scrollbarWidth: 'thin' }}>
        <Navigation compact={compact} />
      </Box>
      <DrawerUser compact={compact} />
    </>
  );
}

/**
 * Navigation drawer. On large screens it is always visible and switches between full width
 * and an icon rail; on smaller screens it slides in over the content.
 */
export default function MainDrawer() {
  const { menuMaster, handlerDrawerOpen } = useMenuMaster();
  const open = menuMaster.isDashboardDrawerOpened;
  const isDesktop = useMediaQuery((theme: Theme) => theme.breakpoints.up('lg'));

  if (!isDesktop) {
    return (
      <MuiDrawer
        variant="temporary"
        open={open}
        onClose={() => handlerDrawerOpen(false)}
        ModalProps={{ keepMounted: true }}
        slotProps={{ paper: { sx: { width: DRAWER_WIDTH, display: 'flex', flexDirection: 'column' } } }}
      >
        <DrawerBody compact={false} />
      </MuiDrawer>
    );
  }

  const width = open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH;

  return (
    <MuiDrawer
      variant="permanent"
      component="aside"
      sx={(theme) => ({
        width,
        flexShrink: 0,
        transition: theme.transitions.create('width', { duration: theme.transitions.duration.shorter }),
        '& .MuiDrawer-paper': {
          width,
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          borderRight: 1,
          borderColor: 'divider',
          transition: theme.transitions.create('width', { duration: theme.transitions.duration.shorter })
        }
      })}
    >
      <DrawerBody compact={!open} />
    </MuiDrawer>
  );
}

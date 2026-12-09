import { ReactNode, useEffect } from 'react';

import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Theme } from '@mui/material/styles';

import { useMenuMaster } from 'contexts/MenuMasterContext';
import AuthGuard from 'guards/AuthGuard';
import { UserSocketProvider } from 'socket/context/UserSocketProvider';
import MainDrawer from './drawer/Drawer';
import Footer from './footer/Footer';
import Header from './header/Header';

interface DashboardLayoutProps {
  children?: ReactNode;
}

/** Signed-in application frame: top bar, navigation drawer and the page with its footer. */
export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { handlerDrawerOpen } = useMenuMaster();
  const isWide = useMediaQuery((theme: Theme) => theme.breakpoints.up('xl'));

  // Expanded drawer on wide screens, icon rail (or hidden drawer) on smaller ones.
  useEffect(() => {
    handlerDrawerOpen(isWide);
  }, [isWide, handlerDrawerOpen]);

  return (
    <AuthGuard>
      <UserSocketProvider>
        <Box sx={{ display: 'flex', width: '100%', minHeight: '100vh' }}>
          <Header />
          <MainDrawer />
          <Box component="main" sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column', px: { xs: 2, sm: 3 }, pb: 2 }}>
            <Toolbar />
            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', pt: { xs: 2, sm: 3 } }}>
              {children}
              <Footer />
            </Box>
          </Box>
        </Box>
      </UserSocketProvider>
    </AuthGuard>
  );
}

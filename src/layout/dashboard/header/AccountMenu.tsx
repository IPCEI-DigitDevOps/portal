import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { LogoutOutlined } from '@ant-design/icons';

import useAuth from 'sections/auth/hooks/useAuth';
import useLogout from '../useLogout';

/** Up to two initials for an avatar, from a name or e-mail address. */
export function initials(name: string): string {
  const parts = name.split(/[\s@._-]+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
}

/** Avatar button with the user's name; opens a menu with account details and sign-out. */
export default function AccountMenu({ showName = true }: { showName?: boolean }) {
  const { t } = useTranslation();
  const { meData } = useAuth();
  const logout = useLogout();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const name = meData?.profile?.lastName ?? meData?.email ?? '';
  const close = () => setAnchor(null);

  return (
    <>
      <ButtonBase
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-label={t('shell.header.account')}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        sx={{ gap: 1, px: 0.75, py: 0.5, borderRadius: 2, '&:hover': { bgcolor: 'action.hover' } }}
      >
        <Avatar sx={{ width: 30, height: 30, fontSize: '0.75rem', bgcolor: 'primary.main' }}>{initials(name)}</Avatar>
        {showName && (
          <Typography variant="subtitle1" noWrap sx={{ maxWidth: 160, textTransform: 'capitalize' }}>
            {name}
          </Typography>
        )}
      </ButtonBase>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 220 } } }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="subtitle1" sx={{ textTransform: 'capitalize' }}>
            {name}
          </Typography>
          {meData?.email && meData.email !== name && (
            <Typography variant="body2" color="text.secondary">
              {meData.email}
            </Typography>
          )}
        </Box>
        <Divider />
        <MenuItem
          onClick={() => {
            close();
            logout();
          }}
        >
          <ListItemIcon>
            <LogoutOutlined />
          </ListItemIcon>
          {t('logout')}
        </MenuItem>
      </Menu>
    </>
  );
}

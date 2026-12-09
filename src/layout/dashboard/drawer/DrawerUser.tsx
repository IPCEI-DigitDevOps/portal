import { useTranslation } from 'react-i18next';

import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { LogoutOutlined } from '@ant-design/icons';

import useAuth from 'sections/auth/hooks/useAuth';
import useLogout from '../useLogout';
import { initials } from '../header/AccountMenu';

/** Signed-in user summary pinned to the bottom of the drawer. */
export default function DrawerUser({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const logout = useLogout();
  const name = user?.email || user?.userName || '';

  const avatar = <Avatar sx={{ width: 32, height: 32, fontSize: '0.8125rem', bgcolor: 'primary.main' }}>{initials(name)}</Avatar>;

  return (
    <Stack
      direction="row"
      sx={{
        alignItems: 'center',
        gap: 1.5,
        px: compact ? 0 : 2,
        py: 1.5,
        justifyContent: compact ? 'center' : 'flex-start',
        borderTop: 1,
        borderColor: 'divider'
      }}
    >
      {compact ? (
        <Tooltip title={name} placement="right">
          {avatar}
        </Tooltip>
      ) : (
        <>
          {avatar}
          <Typography variant="body2" noWrap sx={{ flexGrow: 1, minWidth: 0 }} title={name}>
            {name}
          </Typography>
          <Tooltip title={t('logout')}>
            <IconButton size="small" onClick={logout} aria-label={t('logout')}>
              <LogoutOutlined />
            </IconButton>
          </Tooltip>
        </>
      )}
    </Stack>
  );
}

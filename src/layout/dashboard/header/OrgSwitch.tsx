import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { DownOutlined } from '@ant-design/icons';

import useAuth from 'sections/auth/hooks/useAuth';
import { MemberOfOrganization } from 'store/slices/me/types';
import { useSwitchOrgMutation } from 'store/slices/organizations/organizationSlice';
import { showError } from 'utils/alerts';

/** Shows the active organization and lets the user switch to another one they belong to. */
export default function OrgSwitch() {
  const { t } = useTranslation();
  const { meData, activeOrg } = useAuth();
  const [changeOrg, { isLoading }] = useSwitchOrgMutation();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const handleListItemClick = async (orgId: number) => {
    try {
      await changeOrg({ orgId }).unwrap();
      setAnchor(null);
    } catch (error) {
      showError(error);
    }
  };

  const organizations: MemberOfOrganization[] = meData?.memberOfOrganizations ?? [];

  return (
    <>
      <Button
        color="inherit"
        onClick={(event) => setAnchor(event.currentTarget)}
        endIcon={<DownOutlined style={{ fontSize: '0.75rem' }} />}
        aria-label="organization switch"
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        sx={{ textTransform: 'none', fontWeight: 600, maxWidth: { xs: 160, md: 260 }, '& .MuiButton-endIcon': { ml: 0.75 } }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {activeOrg?.name || t('shell.header.selectOrganization')}
        </span>
      </Button>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 220, maxWidth: 320 } } }}
      >
        <ListSubheader sx={{ lineHeight: '32px' }}>{t('shell.header.organization')}</ListSubheader>
        {organizations.map((org) => {
          const isActive = activeOrg?.userOrganizationId === org.userOrganizationId;
          return (
            <MenuItem
              key={`org_${org.userOrganizationId}`}
              disabled={isLoading}
              selected={isActive}
              onClick={() => handleListItemClick(org.userOrganizationId)}
            >
              <ListItemText primary={org.name} />
              {isLoading && isActive && <CircularProgress size={16} sx={{ ml: 1 }} />}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
}

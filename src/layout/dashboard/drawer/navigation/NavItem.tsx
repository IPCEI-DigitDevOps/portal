import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import useMediaQuery from '@mui/material/useMediaQuery';
import { alpha, Theme } from '@mui/material/styles';

import { useMenuMaster } from 'contexts/MenuMasterContext';
import { NavItemType } from 'types/menu';
import { indent, isActive } from './navUtils';

interface NavItemProps {
  item: NavItemType;
  level: number;
  /** Render as an icon-only button (collapsed drawer). */
  compact?: boolean;
  onNavigate?: () => void;
}

export const navButtonSx = (theme: Theme) => ({
  mx: 1,
  my: 0.25,
  borderRadius: 1.5,
  minHeight: 40,
  '&.Mui-selected': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.16) }
  }
});

/** A navigation link in the drawer. */
export default function NavItem({ item, level, compact = false, onNavigate }: NavItemProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { handlerDrawerOpen } = useMenuMaster();
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('lg'));

  const label = t(`drawer.item.${item.id}`);
  const Icon = item.icon;
  const selected = isActive(item, pathname);

  const handleClick = () => {
    if (isMobile) handlerDrawerOpen(false);
    onNavigate?.();
  };

  const button = (
    <ListItemButton
      component={Link}
      to={item.url ?? '#'}
      target={item.target ? '_blank' : '_self'}
      disabled={item.disabled}
      selected={selected}
      onClick={handleClick}
      aria-label={compact ? label : undefined}
      sx={(theme) => ({
        ...navButtonSx(theme),
        pl: compact ? 0 : indent(level),
        pr: 0,
        justifyContent: compact ? 'center' : 'flex-start'
      })}
    >
      {Icon && (
        <ListItemIcon sx={{ minWidth: compact ? 0 : 32, fontSize: '1.0625rem', color: selected ? 'primary.main' : 'text.secondary' }}>
          <Icon />
        </ListItemIcon>
      )}
      {!compact && (
        <ListItemText
          primary={label}
          secondary={item.caption ? t(`drawer.caption.${item.caption}`) : undefined}
          slotProps={{ primary: { variant: 'body1', sx: { fontWeight: selected ? 600 : 400, textWrap: 'auto' } } }}
        />
      )}
    </ListItemButton>
  );

  return compact ? (
    <Tooltip title={label} placement="right">
      {button}
    </Tooltip>
  ) : (
    button
  );
}

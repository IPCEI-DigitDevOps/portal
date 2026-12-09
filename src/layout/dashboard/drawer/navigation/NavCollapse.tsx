import { MouseEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { DownOutlined, FolderOutlined } from '@ant-design/icons';

import { NavItemType } from 'types/menu';
import NavItem, { navButtonSx } from './NavItem';
import { indent, isActive } from './navUtils';

interface NavCollapseProps {
  menu: NavItemType;
  level: number;
  /** Collapsed drawer: show an icon that opens the children in a flyout menu. */
  compact?: boolean;
}

function NavChildren({ items, level }: { items: NavItemType[]; level: number }) {
  return (
    <>
      {items.map((child) =>
        child.type === 'collapse' ? (
          <NavCollapse key={child.id} menu={child} level={level} />
        ) : (
          <NavItem key={child.id} item={child} level={level} />
        )
      )}
    </>
  );
}

/** Expandable navigation entry with nested entries. */
export default function NavCollapse({ menu, level, compact = false }: NavCollapseProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const active = isActive(menu, pathname);
  const [open, setOpen] = useState(active);
  const [flyoutAnchor, setFlyoutAnchor] = useState<HTMLElement | null>(null);

  // Expand when the user lands on one of this entry's pages.
  useEffect(() => {
    if (active) setOpen(true);
  }, [active, pathname]);

  const label = t(`drawer.collapse.${menu.id}`);
  const Icon = menu.icon ?? (level === 1 ? FolderOutlined : undefined);
  const children = menu.children ?? [];

  const toggle = (event: MouseEvent) => {
    event.stopPropagation();
    setOpen((value) => !value);
  };

  const handleRowClick = () => {
    if (menu.url) {
      navigate(menu.url);
      setOpen(true);
    } else {
      setOpen((value) => !value);
    }
  };

  if (compact) {
    const closeFlyout = () => setFlyoutAnchor(null);
    return (
      <>
        <ListItemButton
          selected={active}
          aria-label={label}
          aria-haspopup="menu"
          aria-expanded={Boolean(flyoutAnchor)}
          onClick={(event) => setFlyoutAnchor(event.currentTarget)}
          sx={(theme) => ({ ...navButtonSx(theme), justifyContent: 'center', px: 0 })}
        >
          {Icon && (
            <ListItemIcon sx={{ minWidth: 0, fontSize: '1.0625rem', color: active ? 'primary.main' : 'text.secondary' }}>
              <Icon />
            </ListItemIcon>
          )}
        </ListItemButton>
        <Menu
          anchorEl={flyoutAnchor}
          open={Boolean(flyoutAnchor)}
          onClose={closeFlyout}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          slotProps={{ paper: { sx: { ml: 1, minWidth: 220 } } }}
        >
          <ListSubheader sx={{ lineHeight: '36px' }}>{label}</ListSubheader>
          {menu.url && (
            <MenuItem component={Link} to={menu.url} selected={pathname === menu.url} onClick={closeFlyout}>
              {label}
            </MenuItem>
          )}
          {children.map((child) => (
            <MenuItem
              key={child.id}
              component={Link}
              to={child.url ?? '#'}
              selected={isActive(child, pathname)}
              disabled={child.disabled}
              onClick={closeFlyout}
            >
              {t(`drawer.${child.type === 'collapse' ? 'collapse' : 'item'}.${child.id}`)}
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  }

  return (
    <>
      <ListItemButton
        selected={active && !open}
        onClick={handleRowClick}
        aria-expanded={open}
        sx={(theme) => ({ ...navButtonSx(theme), pl: indent(level) })}
      >
        {Icon && (
          <ListItemIcon sx={{ minWidth: 32, fontSize: '1.0625rem', color: active ? 'primary.main' : 'text.secondary' }}>
            <Icon />
          </ListItemIcon>
        )}
        <ListItemText
          primary={label}
          secondary={menu.caption ? t(`drawer.caption.${menu.caption}`) : undefined}
          slotProps={{ primary: { variant: 'body1', sx: { fontWeight: active ? 600 : 400, textWrap: 'auto' } } }}
        />
        <IconButton
          size="small"
          edge="end"
          onClick={toggle}
          aria-label={open ? `Collapse ${label}` : `Expand ${label}`}
          sx={{ ml: 0.5, transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none' }}
        >
          <DownOutlined style={{ fontSize: '0.75rem' }} />
        </IconButton>
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <NavChildren items={children} level={level + 1} />
        </List>
      </Collapse>
    </>
  );
}

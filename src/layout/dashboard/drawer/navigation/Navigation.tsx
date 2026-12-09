import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListSubheader from '@mui/material/ListSubheader';

import useMenuItems from 'hooks/useMenuItems';
import { NavItemType } from 'types/menu';
import NavCollapse from './NavCollapse';
import NavItem from './NavItem';

function NavEntry({ item, compact }: { item: NavItemType; compact: boolean }) {
  if (item.type === 'collapse') return <NavCollapse menu={item} level={1} compact={compact} />;
  if (item.type === 'item') return <NavItem item={item} level={1} compact={compact} />;
  return null;
}

/** Role-filtered navigation tree: groups (with optional heading) of links and expandable entries. */
export default function Navigation({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const { items } = useMenuItems();

  return (
    <nav aria-label="Main navigation">
      {items.map((group, index) => {
        if (group.type !== 'group') {
          return <NavEntry key={group.id} item={group} compact={compact} />;
        }

        const showHeading = !compact && Boolean(group.title);
        return (
          <Fragment key={group.id}>
            {index > 0 && !showHeading && <Divider sx={{ my: 1, mx: 2 }} />}
            <List
              disablePadding
              subheader={
                showHeading ? (
                  <ListSubheader
                    disableSticky
                    sx={{
                      bgcolor: 'transparent',
                      pt: 1.5,
                      lineHeight: '32px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      fontSize: '0.6875rem',
                      fontWeight: 600
                    }}
                  >
                    {t(`drawer.title.${group.id}`)}
                  </ListSubheader>
                ) : undefined
              }
            >
              {(group.children ?? []).map((item) => (
                <NavEntry key={item.id} item={item} compact={compact} />
              ))}
            </List>
          </Fragment>
        );
      })}
    </nav>
  );
}

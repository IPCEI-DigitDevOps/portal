import { ComponentType, ReactNode } from 'react';
import { RouteObject } from 'react-router';

import { RoleEnum } from 'store/type/RoleEnum';

export type NavItemKind = 'group' | 'collapse' | 'item';

/**
 * Entry of the dashboard navigation tree (see `menuItems/`).
 * Labels are translated from the entry `id` (`drawer.title.*`, `drawer.collapse.*`, `drawer.item.*`).
 */
export interface NavItemType {
  id?: string;
  /** Fallback label; the visible label comes from the translation of `id`. */
  title?: ReactNode | string;
  type?: NavItemKind | string;
  icon?: ComponentType<any>;
  url?: string;
  /** Path pattern used to detect the active entry when it differs from `url`. */
  link?: string;
  /** Translation key suffix of a small caption under the label (`drawer.caption.*`). */
  caption?: string;
  disabled?: boolean;
  /** Open the link in a new tab. */
  target?: boolean;
  children?: NavItemType[];
  elements?: NavItemType[];
  /** Roles allowed to see the entry and its routes; empty means everyone. */
  allowedRoles?: RoleEnum[];
  /** Routes rendered for this entry inside the dashboard layout. */
  dashboardRoute?: RouteObject[];
}

export type LinkTarget = '_blank' | '_self' | '_parent' | '_top';

export interface MenuProps {
  isDashboardDrawerOpened: boolean;
  isComponentDrawerOpened: boolean;
}

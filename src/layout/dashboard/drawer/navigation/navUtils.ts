import { matchPath } from 'react-router-dom';

import { NavItemType } from 'types/menu';

/** True when the entry's route (or the route of any descendant) is the current page or one of its parents. */
export function isActive(item: NavItemType, pathname: string): boolean {
  const pattern = item.link ?? item.url;
  if (pattern && matchPath({ path: pattern, end: false }, pathname)) return true;
  return (item.children ?? []).some((child) => isActive(child, pathname));
}

/** Left padding (theme spacing units) for an entry nested at `level` (1 = top level). */
export const indent = (level: number) => 1.5 + (level - 1) * 2;

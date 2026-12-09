import { ComponentType, CSSProperties, ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import MuiBreadcrumbs, { BreadcrumbsProps as MuiBreadcrumbsProps } from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export interface BreadcrumbLink {
  title: string;
  /** Route of the crumb; the last crumb (current page) usually has none. */
  to?: string;
  icon?: ComponentType<{ style?: CSSProperties }> | string;
}

export interface BreadcrumbsProps {
  links: BreadcrumbLink[];
  /** Page title shown under the trail. */
  heading?: string;
  subHeading?: string;
  maxItems?: number;
  sx?: MuiBreadcrumbsProps['sx'];
  /** Accepted for compatibility with existing callers; the trail is always built from `links`. */
  custom?: boolean;
  children?: ReactNode;
}

function CrumbIcon({ icon }: { icon: BreadcrumbLink['icon'] }) {
  if (!icon || typeof icon === 'string') return null;
  const Icon = icon;
  return <Icon style={{ fontSize: '0.875rem', marginRight: 6 }} />;
}

/** Page breadcrumb trail with an optional page heading. */
export default function Breadcrumbs({ links, heading, subHeading, maxItems = 8, sx }: BreadcrumbsProps) {
  return (
    <Box component="nav" aria-label="breadcrumb" sx={{ mb: 3 }}>
      <MuiBreadcrumbs maxItems={maxItems} sx={sx}>
        {links.map((crumb, index) => {
          const content = (
            <>
              <CrumbIcon icon={crumb.icon} />
              {crumb.title}
            </>
          );
          return crumb.to ? (
            <Link
              key={`${crumb.title}-${index}`}
              component={RouterLink}
              to={crumb.to}
              variant="body2"
              color="text.secondary"
              sx={{ display: 'inline-flex', alignItems: 'center' }}
            >
              {content}
            </Link>
          ) : (
            <Typography
              key={`${crumb.title}-${index}`}
              variant="body2"
              color="text.primary"
              aria-current={index === links.length - 1 ? 'page' : undefined}
              sx={{ display: 'inline-flex', alignItems: 'center' }}
            >
              {content}
            </Typography>
          );
        })}
      </MuiBreadcrumbs>
      {(heading || subHeading) && (
        <Stack sx={{ mt: 1, gap: 0.5 }}>
          {heading && <Typography variant="h3">{heading}</Typography>}
          {subHeading && (
            <Typography variant="subtitle1" color="text.secondary">
              {subHeading}
            </Typography>
          )}
        </Stack>
      )}
    </Box>
  );
}

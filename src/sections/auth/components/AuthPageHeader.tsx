import { Link } from 'react-router-dom';

import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

interface AuthPageHeaderProps {
  title: string;
  subtitle?: string;
  /** Secondary navigation shown opposite the title (e.g. "Back to login"). */
  link?: { to: string; label: string };
}

/** Title row used at the top of every sign-in flow page. */
export default function AuthPageHeader({ title, subtitle, link }: AuthPageHeaderProps) {
  return (
    <Stack sx={{ gap: 1, mb: 3 }}>
      <Stack direction="row" sx={{ alignItems: 'baseline', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="h3" component="h1">
          {title}
        </Typography>
        {link && (
          <MuiLink component={Link} to={link.to} variant="body2" underline="hover">
            {link.label}
          </MuiLink>
        )}
      </Stack>
      {subtitle && (
        <Typography variant="body1" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Stack>
  );
}

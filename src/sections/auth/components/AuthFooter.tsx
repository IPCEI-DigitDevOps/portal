import { useMemo } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { routePaths } from 'routes/routePaths';
import { useGetTermsQuery } from 'store/slices/terms/slice';
import { TermsEnumType } from 'store/slices/terms/termsType';

/** Copyright line and links to the published legal documents. */
export default function AuthFooter() {
  const { t } = useTranslation();
  const { data: terms } = useGetTermsQuery();
  const termsAndConditions = useMemo(() => terms?.find((t) => t.type === TermsEnumType.TERMS_AND_CONDITIONS), [terms]);
  const privacyPolicy = useMemo(() => terms?.find((t) => t.type === TermsEnumType.PRIVACY_POLICY), [terms]);

  const legalLinkSx = { textDecoration: 'none', '&:hover': { textDecoration: 'underline' } };

  return (
    <Stack
      component="footer"
      direction={{ xs: 'column', sm: 'row' }}
      sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1.5, px: { xs: 2, md: 4 }, py: 2 }}
    >
      <Typography variant="subtitle2" color="text.secondary" align="center">
        <Trans
          i18nKey="footer.copyright"
          t={t}
          values={{ year: new Date().getFullYear(), brandName: t('brandName') }}
          components={{
            url: (
              <Typography
                variant="subtitle2"
                color="primary"
                sx={{ fontWeight: 'bold' }}
                component={MuiLink}
                href={t('brandUrl')}
                target="_blank"
                underline="always"
              >
                {t('brandName')}
              </Typography>
            )
          }}
        />
      </Typography>
      <Stack direction="row" sx={{ gap: 3 }}>
        {termsAndConditions && (
          <Typography variant="subtitle2" color="secondary" component={Link} to={routePaths.legal.termsAndConditions} sx={legalLinkSx}>
            {t('footer.termsAndConditions')}
          </Typography>
        )}
        {privacyPolicy && (
          <Typography variant="subtitle2" color="secondary" component={Link} to={routePaths.legal.privacyPolicy} sx={legalLinkSx}>
            {t('footer.privacyPolicy')}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}

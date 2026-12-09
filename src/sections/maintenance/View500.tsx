import { useTranslation } from 'react-i18next';

import Button from '@mui/material/Button';
import { WarningOutlined } from '@ant-design/icons';

import { APP_DEFAULT_PATH } from 'config';
import StatusMessage from './StatusMessage';

/** Shown by the error boundaries; must not depend on the router. */
export default function View500() {
  const { t } = useTranslation();

  return (
    <StatusMessage
      icon={<WarningOutlined />}
      code="500"
      tone="error"
      title={t('shell.maintenance.serverErrorTitle')}
      description={t('shell.maintenance.serverErrorText')}
    >
      {/* plain href (full reload) so this page also works outside the router and resets broken app state */}
      <Button href={APP_DEFAULT_PATH} variant="contained" sx={{ textTransform: 'none' }}>
        {t('shell.maintenance.backToHome')}
      </Button>
    </StatusMessage>
  );
}

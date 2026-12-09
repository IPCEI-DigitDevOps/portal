import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Button from '@mui/material/Button';
import { RocketOutlined } from '@ant-design/icons';

import { APP_DEFAULT_PATH } from 'config';
import StatusMessage from './StatusMessage';

export default function ComingSoonView() {
  const { t } = useTranslation();

  return (
    <StatusMessage
      icon={<RocketOutlined />}
      tone="info"
      title={t('shell.maintenance.comingSoonTitle')}
      description={t('shell.maintenance.comingSoonText')}
    >
      <Button component={Link} to={APP_DEFAULT_PATH} variant="outlined">
        {t('shell.maintenance.backToHome')}
      </Button>
    </StatusMessage>
  );
}

import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Button from '@mui/material/Button';
import { ToolOutlined } from '@ant-design/icons';

import { APP_DEFAULT_PATH } from 'config';
import StatusMessage from './StatusMessage';

export default function UnderConstructionView() {
  const { t } = useTranslation();

  return (
    <StatusMessage
      icon={<ToolOutlined />}
      tone="warning"
      title={t('shell.maintenance.underConstructionTitle')}
      description={t('shell.maintenance.underConstructionText')}
    >
      <Button component={Link} to={APP_DEFAULT_PATH} variant="contained">
        {t('shell.maintenance.backToHome')}
      </Button>
    </StatusMessage>
  );
}

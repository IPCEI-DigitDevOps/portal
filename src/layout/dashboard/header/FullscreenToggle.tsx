import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { CompressOutlined, ExpandOutlined } from '@ant-design/icons';

/** Toggles browser full-screen mode for the whole page. */
export default function FullscreenToggle() {
  const { t } = useTranslation();
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));

  useEffect(() => {
    const sync = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const toggle = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      document.documentElement.requestFullscreen?.();
    }
  };

  const label = isFullscreen ? t('shell.header.exitFullscreen') : t('shell.header.fullscreen');

  return (
    <Tooltip title={label}>
      <IconButton onClick={toggle} aria-label={label} aria-pressed={isFullscreen}>
        {isFullscreen ? <CompressOutlined /> : <ExpandOutlined />}
      </IconButton>
    </Tooltip>
  );
}

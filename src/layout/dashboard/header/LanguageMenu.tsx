import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';

import { FlagIcon } from 'components/FlagIcon';
import { I18n, LangCodes } from 'config';
import { getLang, setLocalLang } from 'locales/localeUtils';
import useAuth from 'sections/auth/hooks/useAuth';
import { useChangeLangMutation } from 'store/slices/me/slice';
import { useGetStatusQuery } from 'store/slices/status/slice';
import { showErrorMessage } from 'utils/alerts';

/**
 * Language picker. Languages come from the status endpoint; the choice is stored locally
 * and, for signed-in users, saved to their profile.
 */
export default function LanguageMenu() {
  const { t, i18n } = useTranslation();
  const { isLoggedIn } = useAuth();
  const [updateLanguageCode] = useChangeLangMutation();
  const { data: statusData, isLoading: statusIsLoading } = useGetStatusQuery();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const currentLang = getLang();

  const handleSelect = async (lang: I18n) => {
    try {
      await i18n.changeLanguage(lang);
      setLocalLang(lang);
      if (isLoggedIn) await updateLanguageCode(lang).unwrap();
      setAnchor(null);
    } catch (error) {
      console.error('Error changing language:', error);
      showErrorMessage();
    }
  };

  const languages: string[] = !statusIsLoading && Array.isArray(statusData?.languages) ? statusData.languages : [];

  return (
    <>
      <Tooltip title={t('shell.header.language')}>
        <IconButton
          onClick={(event) => setAnchor(event.currentTarget)}
          aria-label={t('shell.header.language')}
          aria-haspopup="menu"
          aria-expanded={Boolean(anchor)}
        >
          <FlagIcon code={currentLang} />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 200 } } }}
      >
        {languages.map((lang) => (
          <MenuItem key={`lang_${lang}`} selected={i18n.language === lang} onClick={() => handleSelect(lang as I18n)} sx={{ gap: 1.5 }}>
            <FlagIcon code={lang} />
            <ListItemText
              primary={LangCodes[lang as keyof typeof LangCodes]}
              secondary={lang.toUpperCase()}
              slotProps={{ secondary: { variant: 'caption' } }}
            />
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

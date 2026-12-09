import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';

import i18next from './locales/i18n';
import ThemeCustomization from 'themes';
import AppErrorBoundary from 'components/AppErrorBoundary';
import { ScreenLoading } from 'components/ScreenLoading';
import { Toast } from 'components/toast/Toast';
import { MenuMasterProvider } from 'contexts/MenuMasterContext';
import { LocalizationProvider } from 'locales/calendar/LocalizationProvider';
import AppRouter from 'routes/AppRouter';
import { AuthProvider } from 'sections/auth/context/AuthProvider';
import { store } from 'store/store';

export default function App() {
  // Wait for i18next so the first render already has translations.
  const [ready, setReady] = useState(i18next.isInitialized);

  useEffect(() => {
    if (!i18next.isInitialized) {
      i18next.on('initialized', () => setReady(true));
    }
  }, []);

  if (!ready) return <ScreenLoading />;

  return (
    <Provider store={store}>
      <ThemeCustomization>
        <AppErrorBoundary>
          <LocalizationProvider>
            <AuthProvider>
              <MenuMasterProvider>
                <AppRouter />
                <Toast />
              </MenuMasterProvider>
            </AuthProvider>
          </LocalizationProvider>
        </AppErrorBoundary>
      </ThemeCustomization>
    </Provider>
  );
}

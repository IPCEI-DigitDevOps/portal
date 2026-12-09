import { useTranslation } from 'react-i18next';

import { routePaths } from 'routes/routePaths';
import AuthPageHeader from './components/AuthPageHeader';
import AuthWrapper from './components/AuthWrapper';
import LoginForm from './LoginForm';

export default function LoginView() {
  const { t } = useTranslation();

  return (
    <AuthWrapper>
      <AuthPageHeader title={t('shell.auth.loginTitle')} link={{ to: routePaths.auth.register, label: t('dontHaveAccount') }} />
      <LoginForm />
    </AuthWrapper>
  );
}

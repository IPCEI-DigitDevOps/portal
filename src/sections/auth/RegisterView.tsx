import { useTranslation } from 'react-i18next';

import { routePaths } from 'routes/routePaths';
import AuthPageHeader from './components/AuthPageHeader';
import AuthWrapper from './components/AuthWrapper';
import RegisterForm from './RegisterForm';

export default function RegisterView() {
  const { t } = useTranslation();

  return (
    <AuthWrapper>
      <AuthPageHeader title={t('shell.auth.registerTitle')} link={{ to: routePaths.auth.login, label: t('register.haveAccount') }} />
      <RegisterForm />
    </AuthWrapper>
  );
}

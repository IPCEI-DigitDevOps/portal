import { useTranslation } from 'react-i18next';

import { routePaths } from 'routes/routePaths';
import AuthPageHeader from 'sections/auth/components/AuthPageHeader';
import AuthWrapper from 'sections/auth/components/AuthWrapper';
import ForgotForm from './ForgotForm';

export default function ForgotPasswordView() {
  const { t } = useTranslation();

  return (
    <AuthWrapper>
      <AuthPageHeader title={t('forgotPassword')} link={{ to: routePaths.auth.login, label: t('backToLogin') }} />
      <ForgotForm />
    </AuthWrapper>
  );
}

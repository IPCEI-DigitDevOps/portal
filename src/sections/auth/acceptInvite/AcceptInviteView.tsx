import { useTranslation } from 'react-i18next';

import { routePaths } from 'routes/routePaths';
import AuthPageHeader from 'sections/auth/components/AuthPageHeader';
import AuthWrapper from 'sections/auth/components/AuthWrapper';
import AcceptForm from './AcceptForm';

export default function AcceptInviteView() {
  const { t } = useTranslation();

  return (
    <AuthWrapper>
      <AuthPageHeader title={t('invitation.acceptInvitation')} link={{ to: routePaths.auth.login, label: t('backToLogin') }} />
      <AcceptForm />
    </AuthWrapper>
  );
}

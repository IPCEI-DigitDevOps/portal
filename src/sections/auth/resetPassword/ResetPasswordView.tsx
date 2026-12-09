import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { routePaths } from 'routes/routePaths';
import AuthPageHeader from 'sections/auth/components/AuthPageHeader';
import AuthWrapper from 'sections/auth/components/AuthWrapper';
import CodeVerificationForm from './CodeVerificationForm';
import ResetPasswordForm from './ResetPasswordForm';

enum Steps {
  PASSWORD = 'PASSWORD',
  OTP = 'OTP'
}

export default function ResetPasswordView() {
  const [activeStep, setActiveStep] = useState<Steps>(Steps.PASSWORD);
  const { t } = useTranslation();
  const [newPassword, setNewPassword] = useState<string>('');
  const title = activeStep === Steps.PASSWORD ? t('resetPassword.changePasword') : t('resetPassword.otpTitle');
  const subTitle = activeStep === Steps.PASSWORD ? t('resetPassword.changePaswordSubtitle') : t('resetPassword.otpSubtitleTitle');

  const handlePasswordSuccess = (password: string) => {
    setNewPassword(password);
    setActiveStep(Steps.OTP);
  };

  return (
    <AuthWrapper>
      <AuthPageHeader title={title} subtitle={subTitle} link={{ to: routePaths.auth.login, label: t('backToLogin') }} />
      {activeStep === Steps.PASSWORD ? <ResetPasswordForm onSuccess={handlePasswordSuccess} /> : null}
      {activeStep === Steps.OTP ? <CodeVerificationForm newPassword={newPassword} /> : null}
    </AuthWrapper>
  );
}

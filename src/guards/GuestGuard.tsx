import { ReactNode, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { APP_DEFAULT_PATH } from 'config';
import useAuth from 'sections/auth/hooks/useAuth';

/** For pages meant for signed-out users: a signed-in user is redirected to the app. */
export default function GuestGuard({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isLoggedIn) {
      navigate(APP_DEFAULT_PATH, { replace: true });
    }
  }, [isLoggedIn, navigate, location]);

  return children;
}

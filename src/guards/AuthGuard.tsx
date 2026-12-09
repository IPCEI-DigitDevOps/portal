import { ReactNode, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Loader from 'components/Loader';
import useAuth from 'sections/auth/hooks/useAuth';

/** Renders its children only for signed-in users; everyone else is sent to the login page. */
export default function AuthGuard({ children }: { children: ReactNode }) {
  const { isLoggedIn, isInitialized } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/auth/login', { replace: true });
    }
  }, [isLoggedIn, navigate, location]);

  if (!isInitialized || !isLoggedIn) {
    return <Loader />;
  }

  return children;
}

import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import useAuth from 'sections/auth/hooks/useAuth';

/** Signs the user out and returns to the login page. */
export default function useLogout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return useCallback(async () => {
    try {
      await logout();
      navigate(`/auth/login`, { state: { from: '' } });
    } catch (err) {
      console.error(err);
    }
  }, [logout, navigate]);
}

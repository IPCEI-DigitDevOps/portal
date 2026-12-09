import { lazy } from 'react';
import { Outlet } from 'react-router-dom';

import GuestGuard from 'guards/GuestGuard';

const Header = lazy(() => import('layout/landing/header/Header'));
const Footer = lazy(() => import('layout/landing/footer/Footer'));

/** Layout for public pages (sign-in flows, legal documents): landing header, page, landing footer. */
export default function AuthLayout() {
  return (
    <GuestGuard>
      <Header />
      <Outlet />
      <Footer />
    </GuestGuard>
  );
}

/** File: src/components/layout/AppLayout.jsx — Shared background, header, content outlet and footer. */
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';
export default function AppLayout() {
  const { pathname } = useLocation();

  // BrowserRouter does not support React Router's data-router ScrollRestoration.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return <><div className="sculpture" aria-hidden="true" /><Navbar /><main className="site-main"><Outlet /></main><Footer /></>;
}

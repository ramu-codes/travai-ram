/** File: src/components/routes/ProtectedRoute.jsx — Redirects signed-out visitors while preserving their intended route. */
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../../context/AuthContext';
export default function ProtectedRoute({ children }) {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <div className="page-loading" aria-live="polite">Checking your session…</div>;
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

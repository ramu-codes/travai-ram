/** Restricts the admin console to authenticated accounts with isAdmin=true. */
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../../context/AuthContext';

export default function AdminRoute({ children }) {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <div className="page-loading" aria-live="polite">Checking administrator access…</div>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname, message: 'Log in with an administrator account.' }} />;
  if (!user.isAdmin) return <Navigate to="/" replace />;
  return children;
}

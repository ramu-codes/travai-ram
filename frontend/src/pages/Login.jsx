/**
 * File: src/pages/Login.jsx
 * Purpose: Authenticates an existing user and returns them to the prior activity.
 */
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import AuthLayout from '../components/auth/AuthLayout';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  if (user) return <Navigate to={location.state?.from || '/'} replace />;

  async function submit(event) {
    event.preventDefault(); setLoading(true); setError('');
    try { await login(values); navigate(location.state?.from || '/', { replace: true }); }
    catch (requestError) { setError(requestError.message); }
    finally { setLoading(false); }
  }

  return <AuthLayout title="Log in" subtitle="Access saved trips, favourites and your profile.">{location.state?.message && <div className="notice">{location.state.message}</div>}{error && <div className="form-error" role="alert">{error}</div>}<form onSubmit={submit} className="stack-form"><label><span>Email</span><input type="email" autoComplete="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} required /></label><label><span>Password</span><div className="password-field"><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} required /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff /> : <Eye />}</button></div></label><Button type="submit" loading={loading}>Log in</Button><Button to="/" variant="secondary">Continue as guest</Button></form><p className="auth-switch">New to TravAI? <Link to="/register" state={location.state}>Create an account</Link></p></AuthLayout>;
}

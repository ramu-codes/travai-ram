/**
 * File: src/pages/Register.jsx
 * Purpose: Creates an account using validated form data and preserves return intent.
 */
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import AuthLayout from '../components/auth/AuthLayout';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { user, register } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  if (user) return <Navigate to={location.state?.from || '/'} replace />;

  async function submit(event) {
    event.preventDefault(); setError('');
    if (values.password !== values.confirmPassword) { setError('Passwords do not match.'); return; }
    if (values.password.length < 8) { setError('Password must contain at least 8 characters.'); return; }
    setLoading(true);
    try { await register({ name: values.name, email: values.email, password: values.password }); navigate(location.state?.from || '/', { replace: true }); }
    catch (requestError) { setError(requestError.message); }
    finally { setLoading(false); }
  }

  return <AuthLayout title="Create your account" subtitle="Save plans and return to your travel ideas from any session.">{error && <div className="form-error" role="alert">{error}</div>}<form onSubmit={submit} className="stack-form"><label><span>Full name</span><input autoComplete="name" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} required /></label><label><span>Email</span><input type="email" autoComplete="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} required /></label><label><span>Password</span><div className="password-field"><input type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} minLength="8" required /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff /> : <Eye />}</button></div></label><label><span>Confirm password</span><input type="password" autoComplete="new-password" value={values.confirmPassword} onChange={(e) => setValues({ ...values, confirmPassword: e.target.value })} required /></label><Button type="submit" loading={loading}>Create account</Button><Button to="/" variant="secondary">Continue as guest</Button></form><p className="auth-switch">Already have an account? <Link to="/login" state={location.state}>Log in</Link></p></AuthLayout>;
}

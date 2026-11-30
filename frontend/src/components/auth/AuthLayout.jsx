/** File: src/components/auth/AuthLayout.jsx — Shared split-screen shell for login and registration. */
import { Plane, X } from 'lucide-react';
import { Link } from 'react-router';
import GlassPanel from '../ui/GlassPanel';
export default function AuthLayout({ title, subtitle, children }) {
  return <main className="auth-page"><div className="sculpture" aria-hidden="true" /><Link className="auth-close" to="/" aria-label="Continue as guest"><X /></Link><GlassPanel className="auth-shell"><div className="auth-visual"><img src="https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1200&q=84" alt="Historic Indian architecture beside water" /><div><Link className="brand brand--light" to="/"><Plane /><span>Trav<strong>AI</strong></span></Link><p className="eyebrow">Plan smarter. Explore more.</p><h1>Your next story begins with a thoughtful plan.</h1></div></div><section className="auth-form"><div><p className="eyebrow">Welcome to TravAI</p><h1>{title}</h1><p>{subtitle}</p></div>{children}</section></GlassPanel></main>;
}

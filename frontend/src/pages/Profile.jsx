/** File: src/pages/Profile.jsx — Authenticated profile and travel preference editor. */
import { useState } from 'react';
import Button from '../components/ui/Button';
import GlassPanel from '../components/ui/GlassPanel';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [values, setValues] = useState({ name: user.name, mobile: user.mobile || '', travelStyle: user.preferences?.travelStyle || '', budget: user.preferences?.budget || '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(event) { event.preventDefault(); setLoading(true); setStatus(''); try { await updateProfile({ name: values.name, mobile: values.mobile, preferences: { travelStyle: values.travelStyle, budget: values.budget, interests: user.preferences?.interests || [] } }); setStatus('Profile updated.'); } catch (error) { setStatus(error.message); } finally { setLoading(false); } }
  return <div className="page profile-page"><div className="page-heading"><p className="eyebrow">Account settings</p><h1>Your profile</h1><p>Keep a small set of preferences to make future planning faster.</p></div><GlassPanel as="form" className="profile-form" onSubmit={submit}>{status && <div className="notice" role="status">{status}</div>}<div className="form-grid"><label><span>Full name</span><input value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} required /></label><label><span>Email</span><input value={user.email} disabled /></label><label><span>Mobile (optional)</span><input value={values.mobile} onChange={(e) => setValues({ ...values, mobile: e.target.value })} /></label><label><span>Travel style</span><select value={values.travelStyle} onChange={(e) => setValues({ ...values, travelStyle: e.target.value })}><option value="">No preference</option><option>Relaxed</option><option>Balanced</option><option>Fast-paced</option><option>Budget-conscious</option></select></label><label><span>Typical budget</span><select value={values.budget} onChange={(e) => setValues({ ...values, budget: e.target.value })}><option value="">No preference</option><option>Budget</option><option>Medium</option><option>Luxury</option></select></label></div><Button type="submit" loading={loading}>Save profile</Button></GlassPanel></div>;
}

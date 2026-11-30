/**
 * File: src/pages/AIPlanner.jsx
 * Purpose: Collects guest travel preferences in three accessible steps.
 * Data flow: Form state -> tripService -> Express validation -> Gemini -> Results.
 */
import { Check, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import Button from '../components/ui/Button';
import GlassPanel from '../components/ui/GlassPanel';
import { tripService } from '../services/tripService';

const interests = ['Mountains', 'Beaches', 'Heritage', 'Nature', 'Wildlife', 'Adventure', 'Spiritual', 'City'];
const defaults = { startingLocation: '', destination: '', days: '5', travellers: '2', budget: '30000', interests: [], environment: '', travelStyle: 'Balanced', transport: 'Flexible' };

export default function AIPlanner() {
  const location = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ ...defaults, ...(location.state?.initial || {}) });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const steps = ['Trip basics', 'Preferences', 'Review'];
  const valid = useMemo(() => step === 1 ? form.startingLocation && Number(form.days) > 0 && Number(form.travellers) > 0 : step === 2 ? Number(form.budget) >= 1000 : true, [form, step]);

  function update(name, value) { setForm((current) => ({ ...current, [name]: value })); setError(''); }
  function toggleInterest(value) { update('interests', form.interests.includes(value) ? form.interests.filter((item) => item !== value) : [...form.interests, value]); }
  function next(event) { event.preventDefault(); if (!valid) { setError('Complete the required fields before continuing.'); return; } setStep((current) => Math.min(3, current + 1)); }
  async function generate(event) {
    event.preventDefault(); setLoading(true); setError('');
    const preferences = { ...form, days: Number(form.days), travellers: Number(form.travellers), budget: Number(form.budget) };
    try {
      const result = await tripService.generate(preferences);
      sessionStorage.setItem('travai-current-plan', JSON.stringify(result));
      navigate('/planner/results', { state: result });
    } catch (requestError) { setError(requestError.message || 'TravAI could not generate a plan.'); }
    finally { setLoading(false); }
  }

  return <div className="page planner-page"><div className="page-heading page-heading--center"><p className="eyebrow">AI trip designer</p><h1>Build a journey around you.</h1><p>Core planning is available without an account. Sign in only when you want to save.</p></div><ol className="planner-progress">{steps.map((label, index) => <li key={label} className={step >= index + 1 ? 'is-active' : ''}><span>{step > index + 1 ? <Check /> : index + 1}</span>{label}</li>)}</ol><GlassPanel as="form" className="planner-form" onSubmit={step === 3 ? generate : next}>{error && <div className="form-error" role="alert">{error}</div>}{step === 1 && <div className="form-section"><div className="form-section__heading"><span>01</span><div><h2>Trip basics</h2><p>Start with the shape of your journey.</p></div></div><div className="form-grid"><label><span>Starting city *</span><input value={form.startingLocation} onChange={(e) => update('startingLocation', e.target.value)} placeholder="e.g. Lucknow" required /></label><label><span>Preferred destination</span><input value={form.destination} onChange={(e) => update('destination', e.target.value)} placeholder="Optional" /></label><label><span>Travel duration *</span><input type="number" min="1" max="30" value={form.days} onChange={(e) => update('days', e.target.value)} required /></label><label><span>Travellers *</span><input type="number" min="1" max="20" value={form.travellers} onChange={(e) => update('travellers', e.target.value)} required /></label></div></div>}{step === 2 && <div className="form-section"><div className="form-section__heading"><span>02</span><div><h2>Your preferences</h2><p>Help the recommendation fit your pace and priorities.</p></div></div><div className="form-grid"><label><span>Total budget in INR *</span><input type="number" min="1000" max="10000000" value={form.budget} onChange={(e) => update('budget', e.target.value)} required /></label><label><span>Preferred environment</span><select value={form.environment} onChange={(e) => update('environment', e.target.value)}><option value="">No preference</option><option>Mountains</option><option>Coast</option><option>Forest</option><option>Desert</option><option>City</option></select></label><label><span>Travel style</span><select value={form.travelStyle} onChange={(e) => update('travelStyle', e.target.value)}><option>Relaxed</option><option>Balanced</option><option>Fast-paced</option><option>Luxury</option><option>Budget-conscious</option></select></label><label><span>Transport preference</span><select value={form.transport} onChange={(e) => update('transport', e.target.value)}><option>Flexible</option><option>Train</option><option>Flight</option><option>Road</option><option>Public transport</option></select></label></div><fieldset className="choice-fieldset"><legend>Travel interests</legend><div className="choice-grid">{interests.map((item) => <button type="button" className={form.interests.includes(item) ? 'choice is-selected' : 'choice'} onClick={() => toggleInterest(item)} key={item}>{form.interests.includes(item) && <Check />} {item}</button>)}</div></fieldset></div>}{step === 3 && <div className="form-section"><div className="form-section__heading"><span>03</span><div><h2>Review and generate</h2><p>Check the details before TravAI sends them to the AI service.</p></div></div><dl className="review-list"><div><dt>Route</dt><dd>{form.startingLocation} → {form.destination || form.environment || 'personalized recommendations'}</dd></div><div><dt>Trip</dt><dd>{form.days} days · {form.travellers} traveller(s)</dd></div><div><dt>Budget</dt><dd>₹{Number(form.budget).toLocaleString('en-IN')} total</dd></div><div><dt>Style</dt><dd>{form.travelStyle} · {form.transport}</dd></div><div><dt>Interests</dt><dd>{form.interests.join(', ') || 'Open to suggestions'}</dd></div></dl><div className="notice"><Sparkles /> AI results may contain estimates or errors. Verify prices, schedules, safety advice and availability independently.</div></div>}<div className="form-actions">{step > 1 ? <Button type="button" variant="secondary" onClick={() => setStep(step - 1)}>Back</Button> : <span />}{step < 3 ? <Button type="submit">Continue</Button> : <Button type="submit" loading={loading}><Sparkles /> Generate my plan</Button>}</div></GlassPanel></div>;
}

/**
 * File: src/pages/TripResults.jsx
 * Purpose: Renders validated AI output and offers copy/edit/authenticated save actions.
 */
import { Check, Copy, Save } from 'lucide-react';
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import Button from '../components/ui/Button';
import GlassPanel from '../components/ui/GlassPanel';
import ItineraryTimeline from '../components/planner/ItineraryTimeline';
import { useAuth } from '../context/AuthContext';
import { tripService } from '../services/tripService';

export default function TripResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [notice, setNotice] = useState('');
  let result = location.state;
  if (!result) { try { result = JSON.parse(sessionStorage.getItem('travai-current-plan')); } catch { result = null; } }
  if (!result?.plan || !result?.preferences) return <Navigate to="/planner" replace />;
  const { plan, preferences } = result;

  async function copyPlan() {
    const text = [plan.summary, ...plan.itinerary.map((day) => `Day ${day.day}: ${day.title}\nMorning: ${day.morning}\nAfternoon: ${day.afternoon}\nEvening: ${day.evening}`), plan.disclaimer].join('\n\n');
    try { await navigator.clipboard.writeText(text); setNotice('Itinerary copied to your clipboard.'); } catch { setNotice('Copy is unavailable in this browser.'); }
  }
  async function savePlan() {
    if (!user) { navigate('/login', { state: { from: '/planner/results', message: 'Sign in to save this itinerary.' } }); return; }
    try { await tripService.save({ title: `${preferences.destination || 'Personalized India trip'} · ${preferences.days} days`, preferences, plan }); setNotice('Trip saved to My Trips.'); } catch (error) { setNotice(error.message); }
  }

  return <div className="page results-page"><div className="page-heading"><p className="eyebrow">Your personalized route</p><h1>{preferences.destination || 'A journey shaped around you'}</h1><p>{preferences.days} days · {preferences.travellers} traveller(s) · ₹{preferences.budget.toLocaleString('en-IN')} total budget</p></div>{notice && <div className="notice" role="status"><Check /> {notice}</div>}<div className="results-grid"><div><GlassPanel className="result-intro"><h2>Trip overview</h2><p>{plan.summary}</p></GlassPanel><GlassPanel className="itinerary-panel"><h2>Day-by-day itinerary</h2><ItineraryTimeline days={plan.itinerary} /></GlassPanel></div><aside><GlassPanel className="results-sidebar"><h2>Plan details</h2>{plan.recommendedDestinations?.length > 0 && <section><h3>Why these places</h3>{plan.recommendedDestinations.map((item) => <div key={item.name}><strong>{item.name}{item.state ? `, ${item.state}` : ''}</strong><p>{item.reason}</p></div>)}</section>}{plan.budgetBreakdown?.length > 0 && <section><h3>Estimated budget</h3><ul>{plan.budgetBreakdown.map((item) => <li key={item.category}><span>{item.category}</span><strong>₹{item.amount.toLocaleString('en-IN')}</strong></li>)}</ul></section>}<Button onClick={savePlan}><Save /> Save trip</Button><Button variant="secondary" onClick={copyPlan}><Copy /> Copy itinerary</Button><Button variant="secondary" onClick={() => navigate('/planner', { state: { initial: preferences } })}>Edit preferences</Button><p className="fine-print">{plan.disclaimer}</p></GlassPanel></aside></div><div className="advice-grid">{[['Transportation', plan.transportation], ['Accommodation', plan.accommodation], ['Practical advice', plan.practicalAdvice], ['Precautions', plan.precautions]].filter(([, values]) => values?.length).map(([title, values]) => <GlassPanel key={title}><h2>{title}</h2><ul>{values.map((value) => <li key={value}>{value}</li>)}</ul></GlassPanel>)}</div></div>;
}

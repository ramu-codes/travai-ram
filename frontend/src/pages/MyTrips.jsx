/** File: src/pages/MyTrips.jsx — Authenticated list and deletion of the current user's saved trips. */
import { CalendarDays, MapPin, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import GlassPanel from '../components/ui/GlassPanel';
import Button from '../components/ui/Button';
import { EmptyState, ErrorState } from '../components/ui/StatusState';
import { tripService } from '../services/tripService';

export default function MyTrips() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  function load() { setLoading(true); tripService.list().then((data) => setItems(data.items || [])).catch((requestError) => setError(requestError.message)).finally(() => setLoading(false)); }
  useEffect(load, []);
  async function remove(id) { try { await tripService.remove(id); setItems((current) => current.filter((item) => item._id !== id)); } catch (requestError) { setError(requestError.message); } }
  return <div className="page"><div className="page-heading"><p className="eyebrow">Your travel library</p><h1>My Trips</h1><p>Saved itineraries are private to your account.</p></div>{error && <ErrorState message={error} onRetry={load} />}{!error && !loading && !items.length && <EmptyState title="No saved trips yet" message="Generate a plan, then save it here." />}{loading ? <div className="page-loading">Loading your trips…</div> : <div className="saved-trip-grid">{items.map((item) => <GlassPanel key={item._id} className="saved-trip"><p className="eyebrow">Saved {new Date(item.createdAt).toLocaleDateString()}</p><h2>{item.title}</h2><p><MapPin /> {item.preferences.startingLocation} → {item.preferences.destination || 'Personalized route'}</p><p><CalendarDays /> {item.preferences.days} days · {item.preferences.travellers} traveller(s)</p><div className="saved-trip__actions"><Button to="/planner/results" state={{ preferences: item.preferences, plan: item.plan }}>Open itinerary</Button><button className="icon-button danger-button" onClick={() => remove(item._id)} aria-label={`Delete ${item.title}`}><Trash2 /></button></div></GlassPanel>)}</div>}</div>;
}

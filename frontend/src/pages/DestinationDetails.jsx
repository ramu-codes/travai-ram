/**
 * File: src/pages/DestinationDetails.jsx
 * Purpose: Detailed public destination view with planning and authenticated save actions.
 */
import { ArrowLeft, CalendarDays, Heart, MapPin, Route } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import Button from '../components/ui/Button';
import GlassPanel from '../components/ui/GlassPanel';
import { ErrorState } from '../components/ui/StatusState';
import { destinations } from '../data/destinations';
import { destinationService } from '../services/destinationService';
import { tripService } from '../services/tripService';
import { useAuth } from '../context/AuthContext';

export default function DestinationDetails() {
  const { slug } = useParams();
  const bundledItem = destinations.find((entry) => entry.slug === slug);
  const [item, setItem] = useState(bundledItem);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const automaticSaveAttempted = useRef(false);

  const saveFavourite = useCallback(async () => {
    if (!user) { navigate('/login', { state: { from: location.pathname, message: 'Sign in to save this destination.' } }); return; }
    if (!/^[a-f\d]{24}$/i.test(item?._id || '')) { setNotice('Start and seed the API to save a bundled catalogue destination.'); return; }
    try { await tripService.addFavourite(item._id); setNotice(`${item.name} is in your favourites.`); } catch (requestError) { setNotice(requestError.message); }
  }, [item, location.pathname, navigate, user]);

  useEffect(() => {
    const controller = new AbortController();
    destinationService.get(slug, controller.signal).then((data) => setItem(data.item)).catch((requestError) => { if (requestError.name !== 'AbortError' && !bundledItem) setError(requestError.message); });
    return () => controller.abort();
  }, [bundledItem, slug]);

  useEffect(() => {
    if (location.state?.favouriteRequested && item && !automaticSaveAttempted.current) {
      automaticSaveAttempted.current = true;
      saveFavourite();
    }
  }, [item, location.state?.favouriteRequested, saveFavourite]);

  if (error) return <div className="page"><ErrorState message={error} onRetry={() => location.reload()} /></div>;
  if (!item) return <div className="page-loading">Loading destination…</div>;
  const image = item.images?.[0] || item.gallery?.[0];
  return <div className="page destination-detail"><Link className="back-link" to="/explore"><ArrowLeft /> Back to destinations</Link><div className="detail-title"><div><p className="eyebrow">{item.categories?.join(' · ') || item.category}</p><h1>{item.name}</h1><p><MapPin /> {item.state}</p></div><button className="button button--secondary" onClick={saveFavourite}><Heart /> Favourite</button></div>{notice && <div className="notice" role="status">{notice}</div>}<div className="detail-hero">{image && <img src={image} alt={`${item.name}, ${item.state}`} />}</div><div className="detail-grid"><div className="detail-content"><section><h2>About {item.name}</h2><p>{item.description}</p>{item.tagline && <p><strong>{item.tagline}</strong></p>}</section><section><h2>Major attractions</h2><div className="attraction-grid">{(item.attractions || []).map((attraction) => <GlassPanel key={attraction.name}><h3>{attraction.name}</h3>{attraction.description && <p>{attraction.description}</p>}{attraction.timing && <p className="fine-print">{attraction.timing}</p>}</GlassPanel>)}</div></section><section><h2>Getting there</h2>{item.nearestAirport && <p><strong>Nearest airport:</strong> {item.nearestAirport}</p>}{item.nearestRailway && <p><strong>Nearest railway:</strong> {item.nearestRailway}</p>}{(item.transport || []).map((option, index) => <p key={index}><strong>{option.type}:</strong> {option.from}{option.time ? ` · ${option.time}` : ''}</p>)}</section>{item.foods?.length > 0 && <section><h2>Local food</h2><ul>{item.foods.map((food) => <li key={food.name}><strong>{food.name}</strong>{food.famous ? ` — ${food.famous}` : ''}</li>)}</ul></section>}{item.culture?.length > 0 && <section><h2>Culture</h2><ul>{item.culture.map((entry) => <li key={entry}>{entry}</li>)}</ul></section>}{item.tips?.length > 0 && <section><h2>Practical information</h2><ul>{item.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul></section>}{item.sources?.length > 0 && <section><h2>Information sources</h2><p className="fine-print">Destination copy is demo content based on the official tourism sources below. Recheck current fees, timings and conditions.</p><ul>{item.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section>}</div><aside><GlassPanel className="trip-summary"><h2>Plan this trip</h2><div><CalendarDays /><span><small>Best time listed</small>{item.bestTime || 'Not available'}</span></div><div><Route /><span><small>Estimated cost</small>{item.estimatedCost || item.avgCost || 'Not available'}</span></div>{item.durationNeeded && <div><CalendarDays /><span><small>Suggested duration</small>{item.durationNeeded}</span></div>}<p className="fine-print">Cost and timing details are estimates or source-provided descriptions. Verify them before booking.</p><Button to="/planner" state={{ initial: { destination: item.name } }}>Plan a trip</Button></GlassPanel></aside></div></div>;
}

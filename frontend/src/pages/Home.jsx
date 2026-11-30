/**
 * File: src/pages/Home.jsx
 * Purpose: Guest-first landing page with trip handoff, interests and destinations.
 * State: The compact search form is forwarded to the multi-step planner.
 */
import { Compass, Leaf, Landmark, Mountain, Palmtree, PawPrint, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../components/ui/Button';
import GlassPanel from '../components/ui/GlassPanel';
import DestinationCard from '../components/destinations/DestinationCard';
import { destinations, states } from '../data/destinations';
import { useAuth } from '../context/AuthContext';
import { destinationService } from '../services/destinationService';
import { LoadingSkeleton } from '../components/ui/StatusState';

const interests = [[Mountain, 'Mountains'], [Palmtree, 'Beaches'], [Compass, 'Adventure'], [PawPrint, 'Wildlife'], [Landmark, 'Heritage'], [Leaf, 'Nature']];

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [search, setSearch] = useState({ startingLocation: '', destination: '', days: '5', budget: '30000', travellers: '2' });
  const [featured, setFeatured] = useState([]);
  const [loadingDestinations, setLoadingDestinations] = useState(true);
  const [catalogueOffline, setCatalogueOffline] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    destinationService.list({ showOnHomepage: true, limit: 8 }, controller.signal)
      .then((payload) => setFeatured(payload.items || payload))
      .catch((error) => {
        if (error.name !== 'AbortError') { setFeatured(destinations.slice(0, 4)); setCatalogueOffline(true); }
      })
      .finally(() => setLoadingDestinations(false));
    return () => controller.abort();
  }, []);

  function submit(event) { event.preventDefault(); navigate('/planner', { state: { initial: search } }); }
  function favourite(destination) {
    if (!user) navigate('/login', { state: { from: `/destinations/${destination.slug}`, message: 'Sign in to save destinations.' } });
    else navigate(`/destinations/${destination.slug}`, { state: { favouriteRequested: true } });
  }

  return <div className="home-page">
    <section className="hero" aria-labelledby="hero-title">
      <img src="https://images.pexels.com/photos/8282510/pexels-photo-8282510.jpeg" alt="Taj Mahal reflected in water at sunrise" />
      <div className="hero__overlay" />
      {/* <div className="hero__content"><p className="eyebrow">Explore India · Your way</p><h1 id="hero-title">Your next adventure starts here.</h1><p>Discover extraordinary destinations and create a personalized travel plan with artificial intelligence.</p><div className="hero__actions"><Button to="/planner" variant="hero">Plan my trip</Button><Button to="/explore" variant="hero-secondary">Explore destinations</Button></div></div>
      <span className="hero__watermark" aria-hidden="true">TRAVAI</span> */}

<div
  className="travai-premium-hero"
  style={{
    position: "relative",
    zIndex: 2,
    maxWidth: "750px",
    padding: "clamp(25px, 4.5vw, 70px)",
    color: "#FFFFFF",
  }}
>
  <p
    style={{
      fontSize: "11px",
      fontWeight: 500,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: "#C5E8D5",
      marginBottom: "22px",
    }}
  >
    INDIA · REIMAGINED
  </p>

  <h1
  id="hero-title"
  style={{
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    fontSize: "clamp(42px, 5.5vw, 88px)",
    fontWeight: 300,
    lineHeight: 1.05,
    letterSpacing: "-0.065em",
    margin: "0 0 24px",
    color: "#F5F5F7",
  }}
>
  Travel.
  <br />

  <span
    style={{
      fontWeight: 300,
      color: "#C5E8D5",
    }}
  >
    Reimagined.
  </span>
</h1>

  <p
    style={{
      fontSize: "clamp(15px, 1.2vw, 18px)",
      fontWeight: 400,
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.85)",
      marginBottom: "28px",
    }}
  >
    Your journey. Thoughtfully planned by AI.
  </p>

  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
    }}
  >
    <Button to="/planner" variant="hero">
      Plan a journey ↗
    </Button>

    <Button to="/explore" variant="hero-secondary">
      Explore
    </Button>
  </div>
</div>

<span
  className="hero__watermark"
  aria-hidden="true"
>
  TRAVAI
</span>
      
    </section>

    <GlassPanel as="form" className="quick-search" onSubmit={submit} aria-label="Quick trip planner">
      <label><span>Starting from</span><input value={search.startingLocation} onChange={(e) => setSearch({ ...search, startingLocation: e.target.value })} placeholder="e.g. Delhi" required /></label>
      <label><span>Where to?</span><input value={search.destination} onChange={(e) => setSearch({ ...search, destination: e.target.value })} placeholder="Destination or environment" /></label>
      <label><span>Days</span><input type="number" min="1" max="30" value={search.days} onChange={(e) => setSearch({ ...search, days: e.target.value })} required /></label>
      <label><span>Budget (₹)</span><input type="number" min="1000" value={search.budget} onChange={(e) => setSearch({ ...search, budget: e.target.value })} required /></label>
      <Button type="submit"><Search size={18} /> Find my trip</Button>
    </GlassPanel>

    <section className="section"><div className="section-heading"><div><p className="eyebrow">Travel by feeling</p><h2>Find your kind of escape</h2></div></div><div className="interest-row">{interests.map(([Icon, label]) => <Link className="interest-chip" to={`/explore?category=${label}`} key={label}><Icon /> {label}</Link>)}</div></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">Curated starting points</p><h2>Destinations to discover</h2></div><Link to="/explore">View all destinations</Link></div>{catalogueOffline && <div className="notice" role="status">The API is unavailable, so a small bundled catalogue is shown.</div>}{loadingDestinations ? <LoadingSkeleton count={4} /> : <div className="card-grid card-grid--four">{featured.slice(0, 8).map((item) => <DestinationCard key={item._id || item.slug} destination={item} onFavourite={favourite} />)}</div>}</section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">Across the country</p><h2>Explore India by state</h2></div></div><div className="state-grid">{states.map((state) => <Link to={`/explore?state=${encodeURIComponent(state)}`} key={state}>{state}</Link>)}</div></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">A clearer way to plan</p><h2>Travel planning, simplified</h2></div></div><div className="steps-grid">{[['01', 'Choose your preferences', 'Tell TravAI where you are starting, your budget and what kind of trip feels right.'], ['02', 'Generate recommendations', 'The backend sends validated preferences to Gemini and checks its structured response.'], ['03', 'Review your journey', 'Explore a day-wise plan, verify estimates, then save it when you are ready.']].map(([number, title, copy]) => <GlassPanel key={number} className="step-card"><span>{number}</span><h3>{title}</h3><p>{copy}</p></GlassPanel>)}</div></section>
  </div>;
}

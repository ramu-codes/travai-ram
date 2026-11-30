/**
 * File: src/pages/Explore.jsx
 * Purpose: Searchable destination catalogue with supported state/category/budget filters.
 * API behavior: Debounces and cancels requests; falls back to bundled public content.
 */
import { Filter, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import DestinationCard from '../components/destinations/DestinationCard';
import GlassPanel from '../components/ui/GlassPanel';
import { EmptyState, LoadingSkeleton } from '../components/ui/StatusState';
import { categories, destinations as bundled, states } from '../data/destinations';
import { destinationService } from '../services/destinationService';
import { useAuth } from '../context/AuthContext';

export default function Explore() {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState({ search: params.get('search') || '', state: params.get('state') || '', category: params.get('category') || '', budget: params.get('budget') || '', sort: params.get('sort') || 'featured' });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setLoading(true);
      setParams(Object.fromEntries(Object.entries(filters).filter(([, value]) => value && value !== 'featured')), { replace: true });
      destinationService.list({ ...filters, limit: 24 }, controller.signal)
        .then((data) => { setItems(data.items || []); setOffline(false); })
        .catch((error) => {
          if (error.name === 'AbortError') return;
          const search = filters.search.toLowerCase();
          let fallback = bundled.filter((item) => (!search || `${item.name} ${item.state} ${item.description}`.toLowerCase().includes(search)) && (!filters.state || item.state === filters.state) && (!filters.category || item.categories.includes(filters.category)) && (!filters.budget || item.budgetTier === filters.budget));
          if (filters.sort === 'name') fallback = [...fallback].sort((a, b) => a.name.localeCompare(b.name));
          if (filters.sort === 'state') fallback = [...fallback].sort((a, b) => a.state.localeCompare(b.state));
          setItems(fallback); setOffline(true);
        })
        .finally(() => setLoading(false));
    }, 300);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [filters, setParams]);

  const resultLabel = useMemo(() => `${items.length} destination${items.length === 1 ? '' : 's'}`, [items.length]);
  function update(name, value) { setFilters((current) => ({ ...current, [name]: value })); }
  function clear() { setFilters({ search: '', state: '', category: '', budget: '', sort: 'featured' }); }
  function favourite(item) { navigate(user ? `/destinations/${item.slug}` : '/login', { state: user ? { favouriteRequested: true } : { from: `/destinations/${item.slug}`, message: 'Sign in to save destinations.' } }); }

  const panel = <GlassPanel className="filter-panel"><div className="filter-panel__title"><h2>Filters</h2><button className="icon-button mobile-only" onClick={() => setMobileFilters(false)} aria-label="Close filters"><X /></button></div><label><span>Search</span><div className="input-icon"><Search /><input value={filters.search} onChange={(e) => update('search', e.target.value)} placeholder="Destination or state" /></div></label><label><span>Experience</span><select value={filters.category} onChange={(e) => update('category', e.target.value)}><option value="">All experiences</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label><span>State or territory</span><select value={filters.state} onChange={(e) => update('state', e.target.value)}><option value="">All locations</option>{states.map((item) => <option key={item}>{item}</option>)}</select></label><label><span>Budget style</span><select value={filters.budget} onChange={(e) => update('budget', e.target.value)}><option value="">Any budget</option><option>Budget</option><option>Medium</option><option>Luxury</option></select></label><button className="text-button" onClick={clear}>Clear filters</button></GlassPanel>;

  return <div className="page"><p className="breadcrumb">Home / Explore</p><div className="page-heading"><p className="eyebrow">Destination discovery</p><h1>Explore India, your way.</h1><p>Search a focused catalogue using filters backed by destination data.</p></div>{offline && <div className="notice" role="status">The API is unavailable, so TravAI is showing its bundled public catalogue.</div>}<button className="button button--secondary filter-trigger" onClick={() => setMobileFilters(true)}><Filter /> Filters</button><div className="explore-layout"><aside className={mobileFilters ? 'filter-drawer is-open' : 'filter-drawer'}>{panel}</aside><section className="explore-results"><div className="results-toolbar"><strong>{loading ? 'Searching…' : resultLabel}</strong><label><span className="sr-only">Sort destinations</span><select value={filters.sort} onChange={(e) => update('sort', e.target.value)}><option value="featured">Featured</option><option value="name">Name</option><option value="state">State</option></select></label></div>{loading ? <LoadingSkeleton count={6} /> : items.length ? <div className="card-grid card-grid--three">{items.map((item) => <DestinationCard key={item._id || item.slug} destination={item} onFavourite={favourite} />)}</div> : <EmptyState title="No destinations match" message="Clear one or more filters and try again." />}</section></div></div>;
}

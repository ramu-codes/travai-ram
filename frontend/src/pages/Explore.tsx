import { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { Search, SlidersHorizontal, MapPin, Star, ChevronRight, ArrowLeft, Hotel, UtensilsCrossed, Compass, ShoppingBag, Gem, Grid3X3, List, Heart, Share2, X, Play, Image as ImageIcon, Video, ChevronLeft, Filter, Clock, IndianRupee, Sparkles, Loader2 } from 'lucide-react';
import Footer from '../components/layout/Footer';
import { fetchApi } from '../lib/api';
import { useAppStore } from '../store/useAppStore';

// ─── Design Tokens ──────────────────────────────────────────────────────────
const GOLD = "#C9A96E";
const GOLD_DIM = "rgba(201,169,110,0.15)";
const DARK_BG = "#080C18";
const DARK_SURFACE = "#0E1320";
const DARK_BORDER = "rgba(255,255,255,0.08)";
const LIGHT_BG = "#F7F4EF";
const LIGHT_BORDER = "#E8E4DD";

const display = (size: string = "1rem", italic: boolean = false, weight: number = 700) => ({
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontSize: size,
  fontStyle: italic ? "italic" : "normal",
  fontWeight: weight,
  letterSpacing: "-0.01em",
} as React.CSSProperties);

const body = (size: string = "0.875rem", color: string = "#0E1320") => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: size,
  color,
} as React.CSSProperties);

const label = (color: string = GOLD) => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "0.65rem",
  fontWeight: 600,
  letterSpacing: "0.22em",
  textTransform: "uppercase" as const,
  color,
} as React.CSSProperties);

interface StateData {
  _id?: string; name: string; slug: string; tagline: string; img: string; category: string; places: number; bestSeason?: string; famous?: string; status?: string;
}

interface PlaceData {
  _id?: string; name: string; slug: string; img: string; rating: number; budget: string; category: string; tags: string[]; description?: string; youtube?: string; youtubeVideos?: string[]; gallery?: string[]; images?: string[]; hotels?: { name: string; price: string; rating: number; tier: string }[]; foods?: { name: string; price: string; veg: boolean; famous: string }[]; transport?: { type: string; from: string; cost: string; time: string }[]; bestTime?: string; safetyRating?: string; avgCost?: string; culture?: string[]; tips?: string[]; state?: string;
}

const PLACE_CATEGORIES = [
  { id: 'All', label: 'All', icon: <Compass size={14} /> },
  { id: 'Place', label: 'Places', icon: <MapPin size={14} /> },
  { id: 'Accommodation', label: 'Stay', icon: <Hotel size={14} /> },
  { id: 'Activity', label: 'Activities', icon: <Compass size={14} /> },
  { id: 'Food', label: 'Food', icon: <UtensilsCrossed size={14} /> },
  { id: 'Shop', label: 'Shopping', icon: <ShoppingBag size={14} /> },
  { id: 'Hidden Gem', label: 'Hidden Gems', icon: <Gem size={14} /> },
];

const FILTERS = {
  budget: ['Budget', 'Medium', 'Luxury'],
  category: ['Beaches', 'Mountains', 'Historical', 'Nature', 'Spiritual', 'Adventure'],
  season: ['Winter', 'Summer', 'Monsoon', 'Any'],
};

const SORT_OPTIONS = [
  { id: 'rating-desc', label: '⭐ Rating (High → Low)' },
  { id: 'rating-asc', label: '⭐ Rating (Low → High)' },
  { id: 'name-asc', label: '🔤 Name (A → Z)' },
  { id: 'name-desc', label: '🔤 Name (Z → A)' },
  { id: 'places-desc', label: '📍 Most Places' },
  { id: 'places-asc', label: '📍 Fewest Places' },
];

function StyleOverrides() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
      * { box-sizing: border-box; }
      .no-scrollbar::-webkit-scrollbar { display: none; }
      .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      .hover-card:hover { transform: translateY(-4px); border-color: ${GOLD} !important; }
      .hover-img { transition: transform 0.7s ease; }
      .hover-card:hover .hover-img { transform: scale(1.08); }
      .hover-text { transition: color 0.2s ease; }
      .hover-card:hover .hover-text { color: ${GOLD} !important; }
      .btn-hover:hover { opacity: 0.9; }
    `}</style>
  );
}

function PlaceDetail({ stateSlug, placeSlug }: { stateSlug: string; placeSlug: string }) {
  const { theme } = useAppStore(); const dark = theme === 'dark';
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [showFullGallery, setShowFullGallery] = useState(false);
  const [activeInfoTab, setActiveInfoTab] = useState<'overview' | 'hotels' | 'food' | 'transport' | 'tips'>('overview');
  const [loading, setLoading] = useState(true);
  const [stateInfo, setStateInfo] = useState<StateData | null>(null);
  const [place, setPlace] = useState<PlaceData | null>(null);
  const [places, setPlaces] = useState<PlaceData[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchApi(`/states/${stateSlug}`);
        if (!mounted) return;
        setStateInfo(data.state);
        setPlaces(data.places || []);
        setPlace((data.places || []).find((p: PlaceData) => p.slug === placeSlug) || null);
      } catch (err) { console.error(err); } finally { if (mounted) setLoading(false); }
    };
    loadData();
    return () => { mounted = false; }
  }, [stateSlug, placeSlug]);

  if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: dark ? DARK_BG : LIGHT_BG }}><Loader2 size={40} color={GOLD} className="animate-spin" /></div>;
  if (!place || !stateInfo) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: dark ? DARK_BG : LIGHT_BG }}><h2 style={{ ...display('2rem', false, 700), color: dark ? '#fff' : '#0E1320' }}>Place not found</h2></div>;

  const gallery = place.gallery?.length ? place.gallery : place.images?.length ? place.images : [place.img];
  const TABS = ['overview', 'hotels', 'food', 'transport', 'tips'] as const;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: dark ? DARK_BG : LIGHT_BG, transition: 'background 0.3s ease' }}>
      <StyleOverrides />

      {/* Hero */}
      <section style={{ position: 'relative', width: '100%', height: '70vh' }}>
        <img src={gallery[activeGalleryIdx]} alt={place.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.7s ease-in-out' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,0.95), rgba(8,12,24,0.4), rgba(8,12,24,0.1))' }} />

        <Link to={`/explore/${stateSlug}`} style={{ position: 'absolute', top: '24px', left: '24px', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', textDecoration: 'none', ...body('0.85rem', '#fff'), fontWeight: 600, zIndex: 10 }}>
          <ArrowLeft size={16} /> Back to {stateInfo.name}
        </Link>

        {gallery.length > 1 && (
          <div style={{ position: 'absolute', bottom: '130px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '12px', zIndex: 10 }}>
            {gallery.map((_, i) => (
              <button key={i} onClick={() => setActiveGalleryIdx(i)} style={{ width: i === activeGalleryIdx ? '24px' : '8px', height: '8px', borderRadius: '4px', background: i === activeGalleryIdx ? GOLD : 'rgba(255,255,255,0.5)', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }} />
            ))}
          </div>
        )}

        {/* Title Overlay */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '3rem 2.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem', flexWrap: 'wrap' }}>
                {place.tags.map(tag => <span key={tag} style={{ ...label('#080C18'), background: GOLD, padding: '6px 14px', borderRadius: '8px' }}>{tag}</span>)}
              </div>
              <h1 style={{ ...display("clamp(3rem, 6vw, 5.5rem)", false, 700), color: '#fff', lineHeight: 1, textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>{place.name}</h1>
              <p style={{ ...body('1.1rem', 'rgba(255,255,255,0.9)'), display: 'flex', alignItems: 'center', gap: '8px', marginTop: '1rem' }}><MapPin size={18} color={GOLD} /> {stateInfo.name}, India</p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '12px 20px', borderRadius: '16px', color: '#fff', ...body('1rem', '#fff'), fontWeight: 700 }}>
                <Star size={18} color={GOLD} fill={GOLD} /> {place.rating}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '12px 20px', borderRadius: '16px', color: '#fff', ...body('1rem', '#fff'), fontWeight: 700 }}>
                <IndianRupee size={18} color="#4ade80" /> {place.budget}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section style={{ maxWidth: '1280px', margin: '-2rem auto 3rem', width: '100%', padding: '0 2.5rem', position: 'relative', zIndex: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          {[
            { label: 'Best Time to Visit', value: place.bestTime || 'Any Season', icon: Clock },
            { label: 'Safety Rating', value: place.safetyRating || 'Safe', icon: Compass },
            { label: 'Average Cost', value: place.avgCost || '₹2,000/day', icon: IndianRupee },
            { label: 'Category', value: place.category, icon: MapPin },
          ].map(info => (
            <div key={info.label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, borderRadius: '20px', boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 30px rgba(14,19,32,0.06)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: GOLD_DIM, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <info.icon size={22} color={GOLD} />
              </div>
              <div>
                <p style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), marginBottom: '4px' }}>{info.label}</p>
                <p style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 700 }}>{info.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Content Area */}
      <section style={{ maxWidth: '1280px', margin: '0 auto 5rem', width: '100%', padding: '0 2.5rem' }}>
        {/* Tabs */}
        <div className="no-scrollbar" style={{ display: 'flex', gap: '12px', overflowX: 'auto', borderBottom: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, paddingBottom: '1rem', marginBottom: '2.5rem' }}>
          {TABS.map(tab => {
            let tb = tab === 'overview' ? '📋 Overview' : tab === 'hotels' ? `🏨 Accommodations (${place.hotels?.length || 0})` : tab === 'food' ? `🍛 Local Food (${place.foods?.length || 0})` : tab === 'transport' ? `🚌 Transport (${place.transport?.length || 0})` : `💡 Tips (${place.tips?.length || 0})`;
            return (
              <button key={tab} onClick={() => setActiveInfoTab(tab)} style={{ padding: '10px 24px', borderRadius: '999px', border: `1px solid ${activeInfoTab === tab ? GOLD : dark ? DARK_BORDER : LIGHT_BORDER}`, background: activeInfoTab === tab ? GOLD_DIM : 'transparent', ...body('0.9rem', activeInfoTab === tab ? GOLD : dark ? 'rgba(255,255,255,0.7)' : '#6B6860'), fontWeight: activeInfoTab === tab ? 700 : 500, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
                {tb}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        {activeInfoTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '4rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              <div>
                <h2 style={{ ...display('2rem', false, 700), color: dark ? '#fff' : '#0E1320', marginBottom: '1rem' }}>About {place.name}</h2>
                <p style={{ ...body('1rem', dark ? 'rgba(255,255,255,0.6)' : '#6B6860'), lineHeight: 1.8 }}>{place.description || 'A popular destination worth exploring.'}</p>
              </div>

              {(() => {
                const ytUrl = place.youtubeVideos?.[0] || place.youtube;
                if (!ytUrl) return null;
                let embedUrl = ytUrl.includes('watch?v=') ? ytUrl.replace('watch?v=', 'embed/') : ytUrl.includes('youtu.be/') ? ytUrl.replace('youtu.be/', 'youtube.com/embed/') : ytUrl;
                return (
                  <div>
                    <h3 style={{ ...display('1.6rem', false, 700), color: dark ? '#fff' : '#0E1320', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}><Video size={20} color="#EF4444" /> Virtual Tour</h3>
                    <div style={{ borderRadius: '24px', overflow: 'hidden', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, aspectRatio: '16/9' }}>
                      <iframe src={embedUrl} title="Video guide" style={{ width: '100%', height: '100%', border: 'none' }} allowFullScreen />
                    </div>
                  </div>
                );
              })()}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ padding: '2rem', borderRadius: '24px', background: `linear-gradient(135deg, ${GOLD_DIM}, transparent)`, border: `1px solid ${GOLD}44`, textAlign: 'center' }}>
                <h4 style={{ ...display('1.5rem', false, 700), color: dark ? '#fff' : '#0E1320', marginBottom: '0.5rem' }}>🤖 AI Travel Plan</h4>
                <p style={{ ...body('0.9rem', dark ? 'rgba(255,255,255,0.6)' : '#6B6860'), marginBottom: '1.5rem', lineHeight: 1.6 }}>Get a complete AI-generated itinerary tailored to you.</p>
                <Link to={`/assistant?q=Plan a trip to ${place.name}`} style={{ display: 'block', padding: '14px', background: GOLD, color: DARK_BG, textDecoration: 'none', borderRadius: '14px', ...body('0.9rem', DARK_BG), fontWeight: 700, letterSpacing: '0.05em' }}>
                  Generate Itinerary
                </Link>
              </div>

              <div style={{ padding: '2rem', borderRadius: '24px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}` }}>
                <h4 style={{ ...display('1.4rem', false, 700), color: dark ? '#fff' : '#0E1320', marginBottom: '1.5rem' }}>Nearby Places</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {places.filter(p => p.slug !== placeSlug).slice(0, 3).map(p => (
                    <Link to={`/explore/${stateSlug}/${p.slug}`} key={p.slug} style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }} className="hover-text hover:opacity-80">
                      <img src={p.img} style={{ width: '56px', height: '56px', borderRadius: '12px', objectFit: 'cover' }} />
                      <div>
                        <h5 style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 600, marginBottom: '2px' }} className="hover-text">{p.name}</h5>
                        <span style={{ ...label('#6B6860') }}>⭐ {p.rating}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs placeholder layout */}
        {activeInfoTab !== 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {/* Dynamic mapping based on tab */}
            {activeInfoTab === 'hotels' && place.hotels?.map((h, i) => (
              <div key={i} style={{ padding: '1.5rem', borderRadius: '20px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: GOLD_DIM, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Hotel size={20} color={GOLD} /></div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 700 }}>{h.name}</h4>
                  <span style={{ ...label('#6B6860') }}>{h.tier}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 700 }}>{h.price}</p>
                  <span style={{ ...label('#6B6860') }}>⭐ {h.rating}</span>
                </div>
              </div>
            ))}
            {activeInfoTab === 'food' && place.foods?.map((f, i) => (
              <div key={i} style={{ padding: '1.5rem', borderRadius: '20px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '24px' }}>{f.veg ? '🥬' : '🍗'}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 700 }}>{f.name}</h4>
                  <span style={{ ...label('#6B6860') }}>{f.famous}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 700 }}>{f.price}</p>
                  <span style={{ ...label(f.veg ? '#4ade80' : '#f87171') }}>{f.veg ? 'Veg' : 'Non-Veg'}</span>
                </div>
              </div>
            ))}
            {activeInfoTab === 'transport' && place.transport?.map((t, i) => (
              <div key={i} style={{ padding: '1.5rem', borderRadius: '20px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '24px' }}>{t.type === 'Flight' ? '✈️' : t.type === 'Train' ? '🚂' : '🚌'}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 700 }}>{t.type}</h4>
                  <span style={{ ...label('#6B6860') }}>From {t.from}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ ...body('1rem', dark ? '#fff' : '#0E1320'), fontWeight: 700 }}>{t.cost}</p>
                  <span style={{ ...label('#6B6860') }}>{t.time}</span>
                </div>
              </div>
            ))}
            {activeInfoTab === 'tips' && place.tips?.map((t, i) => (
              <div key={i} style={{ padding: '1.5rem', borderRadius: '20px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <span style={{ fontSize: '20px' }}>💡</span>
                <p style={{ ...body('0.95rem', dark ? 'rgba(255,255,255,0.8)' : '#0E1320'), lineHeight: 1.6 }}>{t}</p>
              </div>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  )
}

function StateDetail({ stateSlug }: { stateSlug: string }) {
  const { theme } = useAppStore(); const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');
  const [budgetFilter, setBudgetFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [stateInfo, setStateInfo] = useState<StateData | null>(null);
  const [places, setPlaces] = useState<PlaceData[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchApi(`/states/${stateSlug}`);
        if (!mounted) return;
        setStateInfo(data.state);
        setPlaces(data.places || []);
      } catch (err) { console.error(err); } finally { if (mounted) setLoading(false); }
    };
    loadData();
    return () => { mounted = false; }
  }, [stateSlug]);

  const filtered = useMemo(() => {
    let list = [...places];
    if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory);
    if (budgetFilter !== 'All') list = list.filter(p => p.budget === budgetFilter);
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(search.toLowerCase())));
    const [field, dir] = sortBy.split('-');
    list.sort((a, b) => {
      if (field === 'rating') return dir === 'desc' ? b.rating - a.rating : a.rating - b.rating;
      if (field === 'name') return dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      return 0;
    }); return list;
  }, [search, activeCategory, sortBy, budgetFilter, places]);

  if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: dark ? DARK_BG : LIGHT_BG }}><Loader2 size={40} color={GOLD} className="animate-spin" /></div>;
  if (!stateInfo) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: dark ? DARK_BG : LIGHT_BG }}><h2 style={{ ...display('2rem', false, 700), color: dark ? '#fff' : '#0E1320' }}>State not found</h2></div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: dark ? DARK_BG : LIGHT_BG }}>
      <StyleOverrides />
      {/* Hero */}
      <section style={{ position: 'relative', width: '100%', height: '55vh' }}>
        <img src={stateInfo.img} alt={stateInfo.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,0.9), rgba(8,12,24,0.3))' }} />

        <div style={{ position: 'absolute', top: '24px', left: '32px', zIndex: 10 }}>
          <Link to="/explore" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', textDecoration: 'none', ...body('0.85rem', '#fff'), fontWeight: 600 }}>
            <ArrowLeft size={16} /> All States
          </Link>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '3rem 2.5rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h1 style={{ ...display("clamp(3.5rem, 6vw, 6rem)", false, 700), color: '#fff', lineHeight: 1, marginBottom: '1rem', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>{stateInfo.name}</h1>
            <p style={{ ...body('1.2rem', 'rgba(255,255,255,0.8)'), maxWidth: '700px', lineHeight: 1.6 }}>{stateInfo.tagline}</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <span style={{ ...label('#fff'), background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '10px 20px', borderRadius: '12px' }}>📍 {stateInfo.places} places</span>
              {stateInfo.bestSeason && <span style={{ ...label('#fff'), background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '10px 20px', borderRadius: '12px' }}>🌤️ {stateInfo.bestSeason}</span>}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', padding: '3rem 2.5rem', display: 'flex', gap: '3rem' }}>
        <aside style={{ width: '280px', display: 'none' }} className="md:block">
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2rem', borderRadius: '24px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}` }}>
            <h3 style={{ ...display('1.4rem', false, 700), color: dark ? '#fff' : '#0E1320', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}><SlidersHorizontal size={18} color={GOLD} /> Filters</h3>

            <div>
              <label style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), display: 'block', marginBottom: '8px' }}>Search</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6B6860' }} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search places..." style={{ width: '100%', padding: '12px 12px 12px 36px', borderRadius: '12px', background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, color: dark ? '#fff' : '#0E1320', outline: 'none', ...body('0.9rem') }} />
              </div>
            </div>

            <div>
              <label style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), display: 'block', marginBottom: '8px' }}>Budget</label>
              <select value={budgetFilter} onChange={e => setBudgetFilter(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '12px', background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, color: dark ? '#fff' : '#0E1320', outline: 'none', ...body('0.9rem') }}>
                <option value="All">All Budgets</option>
                {FILTERS.budget.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div>
              <label style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), display: 'block', marginBottom: '8px' }}>Sort By</label>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '12px', background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, color: dark ? '#fff' : '#0E1320', outline: 'none', ...body('0.9rem') }}>
                {SORT_OPTIONS.filter(s => s.id.startsWith('rating') || s.id.startsWith('name')).map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </aside>

        <main style={{ flex: 1 }}>
          <div className="no-scrollbar" style={{ display: 'flex', gap: '12px', overflowX: 'auto', marginBottom: '2rem', paddingBottom: '0.5rem' }}>
            {PLACE_CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{ padding: '10px 24px', borderRadius: '999px', border: `1px solid ${activeCategory === cat.id ? GOLD : dark ? DARK_BORDER : LIGHT_BORDER}`, background: activeCategory === cat.id ? GOLD : dark ? DARK_SURFACE : '#fff', ...body('0.9rem', activeCategory === cat.id ? '#080C18' : dark ? 'rgba(255,255,255,0.7)' : '#0E1320'), fontWeight: activeCategory === cat.id ? 700 : 500, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', display: 'flex', items: 'center', gap: '8px' }}>
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>

          <p style={{ ...body('0.9rem', dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), marginBottom: '1.5rem' }}>{filtered.length} locations found</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {filtered.map(place => (
              <Link to={`/explore/${stateSlug}/${place.slug}`} key={place.slug} className="hover-card" style={{ display: 'block', textDecoration: 'none', borderRadius: '24px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, overflow: 'hidden', transition: 'all 0.3s ease' }}>
                <div style={{ height: '220px', position: 'relative', overflow: 'hidden' }}>
                  <img src={place.img} alt={place.name} className="hover-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,0.8), transparent)' }} />
                  <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', gap: '6px' }}>
                    {place.tags.slice(0, 2).map(t => <span key={t} style={{ ...label('#fff'), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', padding: '4px 10px', borderRadius: '100px' }}>{t}</span>)}
                  </div>
                  <span style={{ position: 'absolute', top: '16px', right: '16px', ...label('#fff'), background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', padding: '6px 12px', borderRadius: '100px' }}>{place.budget}</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 className="hover-text" style={{ ...display('1.4rem', false, 700), color: dark ? '#fff' : '#0E1320', marginBottom: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{place.name}</h3>
                  <p style={{ ...body('0.9rem', dark ? 'rgba(255,255,255,0.5)' : '#6B6860'), display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.6 }}>{place.description || 'Explore this stunning destination.'}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}` }}>
                    <span style={{ ...label(GOLD), display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={14} fill={GOLD} /> {place.rating}</span>
                    <span className="hover-text" style={{ ...label(GOLD), display: 'flex', alignItems: 'center', gap: '4px' }}>Explore <ChevronRight size={14} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}

function ExploreMain() {
  const { theme, t } = useAppStore(); const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('places-desc');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [seasonFilter, setSeasonFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [statesList, setStatesList] = useState<StateData[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchApi('/states');
        if (!mounted) return;
        setStatesList(data || []);
      } catch (err) { console.error(err); } finally { if (mounted) setLoading(false); }
    };
    loadData();
    return () => { mounted = false; }
  }, []);

  const filteredStates = useMemo(() => {
    let list = [...statesList];
    if (search) {
      list = list.filter(s => (s.name && s.name.toLowerCase().includes(search.toLowerCase())) || (s.tagline && s.tagline.toLowerCase().includes(search.toLowerCase())));
    }
    if (categoryFilter !== 'All') list = list.filter(s => s.category === categoryFilter);
    if (seasonFilter !== 'All') list = list.filter(s => s.bestSeason === seasonFilter || s.bestSeason === 'Any');

    const [field, dir] = sortBy.split('-');
    list.sort((a, b) => {
      if (field === 'name') return dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      if (field === 'places') return dir === 'desc' ? (b.places || 0) - (a.places || 0) : (a.places || 0) - (b.places || 0);
      return 0;
    });
    return list;
  }, [search, sortBy, categoryFilter, seasonFilter, statesList]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: dark ? DARK_BG : LIGHT_BG, transition: 'background 0.3s ease' }}>
      <StyleOverrides />
      {/* Header */}
      <div style={{ padding: '4rem 2.5rem', background: dark ? `linear-gradient(to bottom, ${DARK_SURFACE}, ${DARK_BG})` : `linear-gradient(to bottom, #fff, ${LIGHT_BG})`, borderBottom: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}` }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h1 style={{ ...display('clamp(2.5rem, 5vw, 4rem)', true, 700), color: dark ? '#fff' : '#0E1320', lineHeight: 1, marginBottom: '1rem' }}>Explore India <br /><span style={{ fontStyle: 'normal', color: GOLD }}>By State & Cities</span></h1>
          <p style={{ ...body('1.1rem', dark ? 'rgba(255,255,255,0.6)' : '#6B6860'), maxWidth: '700px', lineHeight: 1.6 }}>Discover 28 states, 8 union territories, and thousands of incredible destinations curated just for you.</p>
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', padding: '3rem 2.5rem', display: 'flex', gap: '3rem' }}>
        <aside style={{ width: '280px', display: 'none' }} className="md:block">
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2rem', borderRadius: '24px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}` }}>
            <h3 style={{ ...display('1.4rem', false, 700), color: dark ? '#fff' : '#0E1320', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}><SlidersHorizontal size={18} color={GOLD} /> Filters</h3>

            <div>
              <label style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), display: 'block', marginBottom: '8px' }}>Search</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6B6860' }} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="States, places..." style={{ width: '100%', padding: '12px 12px 12px 36px', borderRadius: '12px', background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, color: dark ? '#fff' : '#0E1320', outline: 'none', ...body('0.9rem') }} />
              </div>
            </div>

            <div>
              <label style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), display: 'block', marginBottom: '8px' }}>Best Season</label>
              <select value={seasonFilter} onChange={e => setSeasonFilter(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '12px', background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, color: dark ? '#fff' : '#0E1320', outline: 'none', ...body('0.9rem') }}>
                <option value="All">All Seasons</option>
                {FILTERS.season.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), display: 'block', marginBottom: '8px' }}>Sort By</label>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '12px', background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, color: dark ? '#fff' : '#0E1320', outline: 'none', ...body('0.9rem') }}>
                {SORT_OPTIONS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </aside>

        <main style={{ flex: 1 }}>
          <div className="no-scrollbar" style={{ display: 'flex', gap: '12px', overflowX: 'auto', marginBottom: '2rem', paddingBottom: '0.5rem' }}>
            {['All', ...FILTERS.category].map(c => (
              <button key={c} onClick={() => setCategoryFilter(c)} style={{ padding: '10px 24px', borderRadius: '999px', border: `1px solid ${categoryFilter === c ? GOLD : dark ? DARK_BORDER : LIGHT_BORDER}`, background: categoryFilter === c ? GOLD : dark ? DARK_SURFACE : '#fff', ...body('0.9rem', categoryFilter === c ? '#080C18' : dark ? 'rgba(255,255,255,0.7)' : '#0E1320'), fontWeight: categoryFilter === c ? 700 : 500, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
                {c}
              </button>
            ))}
          </div>

          <p style={{ ...body('0.9rem', dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), marginBottom: '1.5rem' }}>{filteredStates.length} amazing states</p>

          {loading ? <div style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Loader2 size={40} color={GOLD} className="animate-spin" /></div> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
              {filteredStates.map(state => (
                <Link to={`/explore/${state.slug}`} key={state.slug} className="hover-card" style={{ display: 'block', textDecoration: 'none', borderRadius: '24px', background: dark ? DARK_SURFACE : '#fff', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`, overflow: 'hidden', transition: 'all 0.3s ease' }}>
                  <div style={{ height: '240px', position: 'relative', overflow: 'hidden' }}>
                    <img src={state.img} alt={state.name} className="hover-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,0.9), transparent)' }} />
                    <div style={{ position: 'absolute', top: '16px', left: '16px' }}><span style={{ ...label('#fff'), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', padding: '6px 12px', borderRadius: '100px' }}>{state.category}</span></div>
                    {state.bestSeason && <div style={{ position: 'absolute', top: '16px', right: '16px' }}><span style={{ ...label('#fff'), background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', padding: '6px 12px', borderRadius: '100px' }}>🌤️ {state.bestSeason}</span></div>}
                    <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
                      <h3 style={{ ...display('1.8rem', false, 700), color: '#fff', textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>{state.name}</h3>
                      <p style={{ ...body('0.9rem', 'rgba(255,255,255,0.8)'), marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{state.tagline}</p>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <span style={{ ...label(dark ? 'rgba(255,255,255,0.5)' : '#6B6860'), display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} color={GOLD} /> {state.places || 0} places</span>
                      <span className="hover-text" style={{ ...label(GOLD), display: 'flex', alignItems: 'center', gap: '4px' }}>Explore <ChevronRight size={14} /></span>
                    </div>
                    <div style={{ background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF', padding: '12px', borderRadius: '12px', border: `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}` }}>
                      <p style={{ ...body('0.85rem', dark ? 'rgba(255,255,255,0.6)' : '#6B6860') }}>Famous for: <span style={{ color: dark ? '#fff' : '#0E1320', fontWeight: 600 }}>{state.famous || 'Many attractions'}</span></p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default function Explore() {
  const { stateSlug, placeSlug } = useParams();
  if (stateSlug && placeSlug) return <PlaceDetail stateSlug={stateSlug} placeSlug={placeSlug} />;
  if (stateSlug) return <StateDetail stateSlug={stateSlug} />;
  return <ExploreMain />;
}

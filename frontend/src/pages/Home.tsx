import { useState } from 'react';
import { Link } from 'react-router';
import { Sparkles, SearchIcon, Heart, Share2, MapPin, TrendingUp, Map, ChevronRight, Play, ArrowRight, Star } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import Footer from '../components/layout/Footer';

const TRENDING = [
  { name: 'Goa Beaches', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600', tag: '🏖️ Relax', cost: '₹20k-35k' },
  { name: 'Manali Adventure', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600', tag: '🏔️ Adventure', cost: '₹15k-25k' },
  { name: 'Jaipur Heritage', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600', tag: '🏰 Culture', cost: '₹18k-30k' },
  { name: 'Kerala Backwaters', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=600', tag: '🌿 Nature', cost: '₹25k-40k' },
  { name: 'Varanasi Ghats', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600', tag: '🕉️ Spiritual', cost: '₹10k-20k' },
  { name: 'Ladakh Road Trip', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', tag: '🛣️ Adventure', cost: '₹30k-50k' },
];

const CATEGORIES = [
  { name: 'Beaches', emoji: '🏖️', count: 42 },
  { name: 'Mountains', emoji: '🏔️', count: 56 },
  { name: 'Historical', emoji: '🏛️', count: 38 },
  { name: 'Food Trails', emoji: '🍜', count: 27 },
  { name: 'Sunset Points', emoji: '🌅', count: 19 },
  { name: 'Wildlife', emoji: '🐅', count: 23 },
];

const STATES = ['Rajasthan', 'Kerala', 'Himachal Pradesh', 'Goa', 'Tamil Nadu', 'Uttarakhand', 'Maharashtra', 'Karnataka'];

const AI_RECS = [
  { name: 'Himachal Budget Trip', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600', score: 92, reason: 'Because you love mountains + budget' },
  { name: 'Pondicherry Escape', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', score: 87, reason: 'Trending for couples this season' },
  { name: 'Udaipur Heritage', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600', score: 85, reason: 'Matches your interest in culture' },
];

const STATS = [
  { num: '1,24,000+', label: 'Happy Travellers' },
  { num: '523', label: 'Destinations' },
  { num: '50,000+', label: 'AI Plans Generated' },
  { num: '4.8★', label: 'Average Rating' },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useAppStore();

  return (
    <div className="w-full flex-1 flex flex-col">

      {/* ═══════════ NEW HERO — Gradient + Cards Style ═══════════ */}
      <section className="relative w-full overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-vercel-violet/5 via-background to-neon-cyan/5" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vercel-violet/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-cyan/8 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — Text */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-vercel-violet/10 border border-vercel-violet/20 text-vercel-violet text-sm font-semibold px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4" /> Powered by AI Intelligence
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                {t('home.hero.title')}{' '}
                <span className="bg-gradient-to-r from-vercel-violet to-neon-cyan bg-clip-text text-transparent">{t('home.hero.subtitle')}</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">{t('home.hero.desc')}</p>

              {/* Search Bar */}
              <div className="relative group max-w-xl">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-vercel-violet to-neon-cyan rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                <div className="relative flex items-center bg-card border border-border rounded-2xl p-1.5 shadow-lg">
                  <div className="pl-3 pr-2"><Sparkles className="w-5 h-5 text-vercel-violet" /></div>
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={t('nav.search')} className="flex-1 bg-transparent text-foreground text-sm py-3 px-2 outline-none placeholder-muted-foreground" />
                  <Link to="/assistant" className="bg-gradient-to-r from-vercel-violet to-vercel-violet text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity text-sm">
                    <SearchIcon className="w-4 h-4" /><span className="hidden sm:inline">{t('home.hero.cta')}</span>
                  </Link>
                </div>
              </div>

              {/* Quick chips */}
              <div className="flex flex-wrap gap-2">
                {['Budget under 5000', 'Solo weekend', 'Honeymoon', 'Monsoon escape'].map(c => (
                  <button key={c} className="px-4 py-2 rounded-full bg-secondary border border-border text-sm font-medium text-foreground hover:border-vercel-violet/50 hover:bg-vercel-violet/5 transition-all">{c}</button>
                ))}
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 pt-4">
                {STATS.map(s => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-foreground">{s.num}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Featured Cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {TRENDING.slice(0, 4).map((dest, i) => (
                <Link to="/explore" key={dest.name} className={`group relative overflow-hidden rounded-2xl border border-border hover:border-vercel-violet/40 transition-all shadow-sm hover:shadow-lg ${i === 0 ? 'row-span-2' : ''}`}>
                  <div className={`w-full relative overflow-hidden ${i === 0 ? 'h-full min-h-[320px]' : 'h-[152px]'}`}>
                    <img src={dest.img} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className={`font-bold ${i === 0 ? 'text-xl mb-1' : 'text-sm'}`}>{dest.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/80">{dest.tag}</span>
                        <span className="text-xs font-semibold bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">{dest.cost}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ AI RECOMMENDATIONS ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="w-7 h-7 text-vercel-violet" />
          <h2 className="text-3xl font-bold text-foreground">{t('home.recommended')}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AI_RECS.map(rec => (
            <div key={rec.name} className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-vercel-violet/50 hover:shadow-lg transition-all cursor-pointer">
              <div className="h-48 relative overflow-hidden">
                <img src={rec.img} alt={rec.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">{rec.score}% Match</div>
                <div className="absolute top-3 left-3 flex gap-2">
                  <button className="p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-red-500/80 transition-colors"><Heart className="w-4 h-4" /></button>
                  <button className="p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"><Share2 className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-foreground mb-2">{rec.name}</h3>
                <p className="text-sm font-medium text-vercel-violet bg-vercel-violet/10 inline-block px-3 py-1 rounded-md mb-3">{rec.reason}</p>
                <Link to="/assistant" className="block w-full text-center text-sm font-semibold bg-secondary text-foreground hover:bg-vercel-violet hover:text-white transition-colors py-3 rounded-xl border border-border">
                  {t('common.aiItinerary')}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ TRENDING NOW ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <TrendingUp className="w-7 h-7 text-red-500" />
          <h2 className="text-3xl font-bold text-foreground">{t('home.trending')}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TRENDING.map(t => (
            <Link key={t.name} to="/explore" className="group rounded-xl overflow-hidden border border-border hover:border-vercel-violet/40 transition-all bg-card">
              <div className="h-28 relative overflow-hidden">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-2 left-2 text-white text-xs font-bold">{t.name}</span>
              </div>
              <div className="p-2 flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground">{t.tag}</span>
                <span className="text-[11px] font-semibold text-foreground">{t.cost}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════ CATEGORIES ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-foreground mb-8">{t('home.categories')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(cat => (
            <Link key={cat.name} to="/explore" className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-vercel-violet/50 hover:shadow-md transition-all group cursor-pointer">
              <span className="text-4xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
              <span className="font-semibold text-sm text-foreground">{cat.name}</span>
              <span className="text-xs text-muted-foreground">{cat.count} {t('common.places')}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════ KNOW YOUR STATE ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <MapPin className="w-7 h-7 text-vercel-violet" />
          <h2 className="text-3xl font-bold text-foreground">{t('home.states')}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATES.map(state => (
            <Link key={state} to="/explore" className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-vercel-violet/40 hover:bg-secondary/50 transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-vercel-violet/10 flex items-center justify-center text-vercel-violet font-bold text-lg">{state[0]}</div>
                <span className="font-medium text-sm text-foreground">{state}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-vercel-violet transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════ MAP PLANNER ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-12">
        <div className="rounded-2xl bg-gradient-to-br from-vercel-violet/10 to-neon-cyan/5 border border-vercel-violet/20 p-8 md:p-12">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <Map className="w-7 h-7 text-vercel-violet" />
              <h2 className="text-2xl font-bold text-foreground">{t('home.mapPlanner')}</h2>
            </div>
            <p className="text-muted-foreground">{t('home.hero.desc')}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input placeholder={t('common.from')} className="flex-1 bg-card border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet text-foreground placeholder-muted-foreground" />
              <input placeholder={t('common.to')} className="flex-1 bg-card border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet text-foreground placeholder-muted-foreground" />
              <button className="bg-gradient-to-r from-vercel-violet to-vercel-violet text-white font-bold py-3 px-6 rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap">{t('common.planRoute')}</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

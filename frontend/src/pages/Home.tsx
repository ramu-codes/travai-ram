// import { useState } from 'react';
// import { Link } from 'react-router';
// import { Sparkles, SearchIcon, Heart, Share2, MapPin, TrendingUp, Map, ChevronRight, Play, ArrowRight, Star } from 'lucide-react';
// import { useAppStore } from '../store/useAppStore';
// import Footer from '../components/layout/Footer';

// const TRENDING = [
//   { name: 'Goa Beaches', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600', tag: '🏖️ Relax', cost: '₹20k-35k' },
//   { name: 'Manali Adventure', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600', tag: '🏔️ Adventure', cost: '₹15k-25k' },
//   { name: 'Jaipur Heritage', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600', tag: '🏰 Culture', cost: '₹18k-30k' },
//   { name: 'Kerala Backwaters', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=600', tag: '🌿 Nature', cost: '₹25k-40k' },
//   { name: 'Varanasi Ghats', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600', tag: '🕉️ Spiritual', cost: '₹10k-20k' },
//   { name: 'Ladakh Road Trip', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', tag: '🛣️ Adventure', cost: '₹30k-50k' },
// ];

// const CATEGORIES = [
//   { name: 'Beaches', emoji: '🏖️', count: 42 },
//   { name: 'Mountains', emoji: '🏔️', count: 56 },
//   { name: 'Historical', emoji: '🏛️', count: 38 },
//   { name: 'Food Trails', emoji: '🍜', count: 27 },
//   { name: 'Sunset Points', emoji: '🌅', count: 19 },
//   { name: 'Wildlife', emoji: '🐅', count: 23 },
// ];

// const STATES = ['Rajasthan', 'Kerala', 'Himachal Pradesh', 'Goa', 'Tamil Nadu', 'Uttarakhand', 'Maharashtra', 'Karnataka'];

// const AI_RECS = [
//   { name: 'Himachal Budget Trip', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600', score: 92, reason: 'Because you love mountains + budget' },
//   { name: 'Pondicherry Escape', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', score: 87, reason: 'Trending for couples this season' },
//   { name: 'Udaipur Heritage', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600', score: 85, reason: 'Matches your interest in culture' },
// ];

// const STATS = [
//   { num: '1,24,000+', label: 'Happy Travellers' },
//   { num: '523', label: 'Destinations' },
//   { num: '50,000+', label: 'AI Plans Generated' },
//   { num: '4.8★', label: 'Average Rating' },
// ];

// export default function Home() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const { t } = useAppStore();

//   return (
//     <div className="w-full flex-1 flex flex-col">

//       {/* ═══════════ NEW HERO — Gradient + Cards Style ═══════════ */}
//       <section className="relative w-full overflow-hidden">
//         {/* Background */}
//         <div className="absolute inset-0 bg-gradient-to-br from-vercel-violet/5 via-background to-neon-cyan/5" />
//         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vercel-violet/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
//         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-cyan/8 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">

//             {/* Left — Text */}
//             <div className="space-y-8">
//               <div className="inline-flex items-center gap-2 bg-vercel-violet/10 border border-vercel-violet/20 text-vercel-violet text-sm font-semibold px-4 py-2 rounded-full">
//                 <Sparkles className="w-4 h-4" /> Powered by AI Intelligence
//               </div>

//               <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
//                 {t('home.hero.title')}{' '}
//                 <span className="bg-gradient-to-r from-vercel-violet to-neon-cyan bg-clip-text text-transparent">{t('home.hero.subtitle')}</span>
//               </h1>

//               <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">{t('home.hero.desc')}</p>

//               {/* Search Bar */}
//               <div className="relative group max-w-xl">
//                 <div className="absolute -inset-0.5 bg-gradient-to-r from-vercel-violet to-neon-cyan rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
//                 <div className="relative flex items-center bg-card border border-border rounded-2xl p-1.5 shadow-lg">
//                   <div className="pl-3 pr-2"><Sparkles className="w-5 h-5 text-vercel-violet" /></div>
//                   <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={t('nav.search')} className="flex-1 bg-transparent text-foreground text-sm py-3 px-2 outline-none placeholder-muted-foreground" />
//                   <Link to="/assistant" className="bg-gradient-to-r from-vercel-violet to-vercel-violet text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity text-sm">
//                     <SearchIcon className="w-4 h-4" /><span className="hidden sm:inline">{t('home.hero.cta')}</span>
//                   </Link>
//                 </div>
//               </div>

//               {/* Quick chips */}
//               <div className="flex flex-wrap gap-2">
//                 {['Budget under 5000', 'Solo weekend', 'Honeymoon', 'Monsoon escape'].map(c => (
//                   <button key={c} className="px-4 py-2 rounded-full bg-secondary border border-border text-sm font-medium text-foreground hover:border-vercel-violet/50 hover:bg-vercel-violet/5 transition-all">{c}</button>
//                 ))}
//               </div>

//               {/* Stats */}
//               <div className="flex flex-wrap gap-6 pt-4">
//                 {STATS.map(s => (
//                   <div key={s.label}>
//                     <p className="text-2xl font-bold text-foreground">{s.num}</p>
//                     <p className="text-xs text-muted-foreground">{s.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Right — Featured Cards */}
//             <div className="hidden lg:grid grid-cols-2 gap-4">
//               {TRENDING.slice(0, 4).map((dest, i) => (
//                 <Link to="/explore" key={dest.name} className={`group relative overflow-hidden rounded-2xl border border-border hover:border-vercel-violet/40 transition-all shadow-sm hover:shadow-lg ${i === 0 ? 'row-span-2' : ''}`}>
//                   <div className={`w-full relative overflow-hidden ${i === 0 ? 'h-full min-h-[320px]' : 'h-[152px]'}`}>
//                     <img src={dest.img} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
//                     <div className="absolute bottom-3 left-3 right-3 text-white">
//                       <h3 className={`font-bold ${i === 0 ? 'text-xl mb-1' : 'text-sm'}`}>{dest.name}</h3>
//                       <div className="flex items-center justify-between">
//                         <span className="text-xs text-white/80">{dest.tag}</span>
//                         <span className="text-xs font-semibold bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">{dest.cost}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ═══════════ AI RECOMMENDATIONS ═══════════ */}
//       <section className="w-full max-w-7xl mx-auto px-4 py-16">
//         <div className="flex items-center gap-3 mb-8">
//           <Sparkles className="w-7 h-7 text-vercel-violet" />
//           <h2 className="text-3xl font-bold text-foreground">{t('home.recommended')}</h2>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {AI_RECS.map(rec => (
//             <div key={rec.name} className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-vercel-violet/50 hover:shadow-lg transition-all cursor-pointer">
//               <div className="h-48 relative overflow-hidden">
//                 <img src={rec.img} alt={rec.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
//                 <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">{rec.score}% Match</div>
//                 <div className="absolute top-3 left-3 flex gap-2">
//                   <button className="p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-red-500/80 transition-colors"><Heart className="w-4 h-4" /></button>
//                   <button className="p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"><Share2 className="w-4 h-4" /></button>
//                 </div>
//               </div>
//               <div className="p-5">
//                 <h3 className="text-xl font-bold text-foreground mb-2">{rec.name}</h3>
//                 <p className="text-sm font-medium text-vercel-violet bg-vercel-violet/10 inline-block px-3 py-1 rounded-md mb-3">{rec.reason}</p>
//                 <Link to="/assistant" className="block w-full text-center text-sm font-semibold bg-secondary text-foreground hover:bg-vercel-violet hover:text-white transition-colors py-3 rounded-xl border border-border">
//                   {t('common.aiItinerary')}
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ═══════════ TRENDING NOW ═══════════ */}
//       <section className="w-full max-w-7xl mx-auto px-4 py-12">
//         <div className="flex items-center gap-3 mb-8">
//           <TrendingUp className="w-7 h-7 text-red-500" />
//           <h2 className="text-3xl font-bold text-foreground">{t('home.trending')}</h2>
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//           {TRENDING.map(t => (
//             <Link key={t.name} to="/explore" className="group rounded-xl overflow-hidden border border-border hover:border-vercel-violet/40 transition-all bg-card">
//               <div className="h-28 relative overflow-hidden">
//                 <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                 <span className="absolute bottom-2 left-2 text-white text-xs font-bold">{t.name}</span>
//               </div>
//               <div className="p-2 flex items-center justify-between">
//                 <span className="text-[11px] text-muted-foreground">{t.tag}</span>
//                 <span className="text-[11px] font-semibold text-foreground">{t.cost}</span>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* ═══════════ CATEGORIES ═══════════ */}
//       <section className="w-full max-w-7xl mx-auto px-4 py-12">
//         <h2 className="text-3xl font-bold text-foreground mb-8">{t('home.categories')}</h2>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//           {CATEGORIES.map(cat => (
//             <Link key={cat.name} to="/explore" className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-vercel-violet/50 hover:shadow-md transition-all group cursor-pointer">
//               <span className="text-4xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
//               <span className="font-semibold text-sm text-foreground">{cat.name}</span>
//               <span className="text-xs text-muted-foreground">{cat.count} {t('common.places')}</span>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* ═══════════ KNOW YOUR STATE ═══════════ */}
//       <section className="w-full max-w-7xl mx-auto px-4 py-12">
//         <div className="flex items-center gap-3 mb-8">
//           <MapPin className="w-7 h-7 text-vercel-violet" />
//           <h2 className="text-3xl font-bold text-foreground">{t('home.states')}</h2>
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {STATES.map(state => (
//             <Link key={state} to="/explore" className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-vercel-violet/40 hover:bg-secondary/50 transition-all group">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-lg bg-vercel-violet/10 flex items-center justify-center text-vercel-violet font-bold text-lg">{state[0]}</div>
//                 <span className="font-medium text-sm text-foreground">{state}</span>
//               </div>
//               <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-vercel-violet transition-colors" />
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* ═══════════ MAP PLANNER ═══════════ */}
//       <section className="w-full max-w-7xl mx-auto px-4 py-12">
//         <div className="rounded-2xl bg-gradient-to-br from-vercel-violet/10 to-neon-cyan/5 border border-vercel-violet/20 p-8 md:p-12">
//           <div className="flex-1 space-y-4">
//             <div className="flex items-center gap-3">
//               <Map className="w-7 h-7 text-vercel-violet" />
//               <h2 className="text-2xl font-bold text-foreground">{t('home.mapPlanner')}</h2>
//             </div>
//             <p className="text-muted-foreground">{t('home.hero.desc')}</p>
//             <div className="flex flex-col sm:flex-row gap-3">
//               <input placeholder={t('common.from')} className="flex-1 bg-card border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet text-foreground placeholder-muted-foreground" />
//               <input placeholder={t('common.to')} className="flex-1 bg-card border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet text-foreground placeholder-muted-foreground" />
//               <button className="bg-gradient-to-r from-vercel-violet to-vercel-violet text-white font-bold py-3 px-6 rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap">{t('common.planRoute')}</button>
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// }



import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  Sparkles, SearchIcon, MapPin, TrendingUp, Map,
  Play, ArrowRight, Star, Sun, MessageCircle, BookOpen, Quote, Video
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { fetchApi } from '../lib/api';
import Footer from '../components/layout/Footer';

// --- MOCK DATA ---
const TRENDING_CITIES = [
  { name: 'Goa Coastal', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600', tag: '🏖️ Relax', cost: '₹20k-35k' },
  { name: 'Manali Heights', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600', tag: '🏔️ Adventure', cost: '₹15k-25k' },
  { name: 'Varanasi', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600', tag: '🕉️ Spiritual', cost: '₹10k-20k' },
];

const TRENDING_STATES = [
  { name: 'Rajasthan', desc: 'Forts & Desert Safaris', places: 24, img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600' },
  { name: 'Kerala', desc: 'Backwaters & Nature', places: 18, img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=600' },
  { name: 'Himachal', desc: 'Snow peaks & Treks', places: 32, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600' },
];

const LATEST_BLOGS = [
  { title: "Discover Agra's Timeless Charm", category: 'Culture', time: '5 min', img: 'https://images.unsplash.com/photo-1564507592208-028646b9a80e?w=600' },
  { title: "Stress-Free Vacation Tips", category: 'Guides', time: '7 min', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600' },
  { title: "Best Honeymoon Spots 2026", category: 'Couples', time: '4 min', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600' },
];

const CATEGORIES = [
  { name: 'Beaches', emoji: '🏖️', count: 42 },
  { name: 'Mountains', emoji: '🏔️', count: 56 },
  { name: 'Historical', emoji: '🏛️', count: 38 },
  { name: 'Food Trails', emoji: '🍜', count: 27 },
  { name: 'Wildlife', emoji: '🐅', count: 23 },
  { name: 'Spiritual', emoji: '🕉️', count: 45 },
];

const AI_RECS = [
  { name: 'Himachal Budget Trip', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600', score: 92, reason: 'Matches your budget preference' },
  { name: 'Udaipur Heritage', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600', score: 85, reason: 'Because you love architecture' },
];

const SEASONAL_RECS = [
  { name: 'Summer Escapes', desc: 'Beat the heat in Kashmir', temp: '15°C', img: 'https://images.unsplash.com/photo-1566837497312-7c70e3b4a20b?w=600' },
  { name: 'Monsoon Magic', desc: 'Lush greens of Meghalaya', temp: '22°C', img: 'https://images.unsplash.com/photo-1518314488319-38933b918b95?w=600' },
];

const REVIEWS = [
  { name: "Aarav K.", role: "Solo Traveler", text: "The AI planned my entire 7-day Ladakh trip perfectly. Saved me hours of research!", rating: 5 },
  { name: "Priya S.", role: "Couple", text: "Found the most romantic hidden gems in Kerala through the blogs and explore section.", rating: 5 },
  { name: "Rohan M.", role: "Backpacker", text: "Budget estimations are incredibly accurate. The UI is just gorgeous and easy to use.", rating: 4.5 },
];

const STATS = [
  { num: '1.2L+', label: 'Happy Travellers' },
  { num: '523', label: 'Destinations' },
  { num: '50k+', label: 'AI Plans Generated' },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useAppStore();
  const [featuredCities, setFeaturedCities] = useState<any[] | null>(null);
  const [homepageBlogs, setHomepageBlogs] = useState<any[] | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [citiesRes, blogsRes] = await Promise.all([fetchApi('/cities'), fetchApi('/blogs?limit=6')]);
        if (!mounted) return;
        setFeaturedCities(Array.isArray(citiesRes) ? citiesRes : []);
        const list = Array.isArray(blogsRes) ? blogsRes : [];
        // Admin can control homepage visibility via the city-level `showOnHomepage` flag.
        setHomepageBlogs(list.filter((b: any) => b?.city?.showOnHomepage));
      } catch {
        // keep mocks as fallback
      } finally {
        // no-op
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="w-full flex-1 flex flex-col">

      {/* ═══════════ 1. HERO WITH DYNAMIC COLLAGE ═══════════ */}
      <section className="relative w-full overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-vercel-violet/5 via-background to-neon-cyan/5" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vercel-violet/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Search & Copy */}
            <div className="space-y-8 z-10">
              <div className="inline-flex items-center gap-2 bg-vercel-violet/10 border border-vercel-violet/20 text-vercel-violet text-sm font-semibold px-4 py-2 rounded-full animate-fade-in">
                <Sparkles className="w-4 h-4" /> Meet your new AI Travel Agent
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                {t('home.hero.title') || 'Plan Your Dream'}{' '}
                <span className="bg-gradient-to-r from-vercel-violet to-neon-cyan bg-clip-text text-transparent">
                  {t('home.hero.subtitle') || 'Trip in Seconds'}
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Tell us where you want to go, and our AI will create a personalized itinerary with budgets, activities, and local insights.
              </p>

              {/* Search Bar */}
              <div className="relative group max-w-xl">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-vercel-violet to-neon-cyan rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-500" />
                <div className="relative flex items-center bg-card border border-border rounded-2xl p-1.5 shadow-lg">
                  <div className="pl-3 pr-2"><SearchIcon className="w-5 h-5 text-muted-foreground" /></div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="E.g., A 5-day budget trip to Goa..."
                    className="flex-1 bg-transparent text-foreground text-sm py-3 px-2 outline-none placeholder-muted-foreground"
                  />
                  <Link to="/assistant" className="bg-vercel-violet text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-2 hover:bg-vercel-violet/90 transition-all text-sm shadow-md">
                    <Sparkles className="w-4 h-4" /><span className="hidden sm:inline">Generate Plan</span>
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap gap-8 pt-4 border-t border-border/50">
                {STATS.map(s => (
                  <div key={s.label}>
                    <p className="text-2xl font-black text-foreground">{s.num}</p>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dynamic Visual Collage (Replacing Assistant Preview) */}
            <div className="hidden lg:block relative z-10 w-full h-[550px]">
              <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl group border border-border/50 bg-background">

                {/* Main Beach Background */}
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80"
                  alt="Beach Background"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110 opacity-90"
                />
                {/* Gradient Overlay for blending */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-vercel-violet/20 mix-blend-overlay" />

                {/* --- Floating Media Elements (The "Swirl") --- */}

                {/* 1. Top Left - Small Video Representation */}
                <div className="absolute top-[10%] left-[8%] w-32 h-24 rounded-xl overflow-hidden shadow-xl border-2 border-white/20 -rotate-12 hover:rotate-0 hover:scale-125 transition-all duration-300 z-10 cursor-pointer backdrop-blur-sm">
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-10"><Play className="w-6 h-6 text-white/80 fill-white/80" /></div>
                  <img src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=400" className="w-full h-full object-cover" />
                </div>

                {/* 2. Top Right - Square Image */}
                <div className="absolute top-[5%] right-[15%] w-24 h-24 rounded-2xl overflow-hidden shadow-xl border-2 border-white/30 rotate-6 hover:-rotate-3 hover:scale-110 transition-all duration-300 z-20">
                  <img src="https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400" className="w-full h-full object-cover" />
                </div>

                {/* 3. Center Left - Portrait Image */}
                <div className="absolute top-[40%] left-[5%] w-28 h-40 rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 -rotate-6 hover:rotate-3 hover:scale-110 transition-all duration-300 z-30">
                  <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400" className="w-full h-full object-cover" />
                </div>

                {/* 4. Center - The Highlight Card (Simulated Video) */}
                <div className="absolute top-[30%] left-[35%] w-48 h-56 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/40 rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500 z-40 bg-black/50 backdrop-blur-md">
                  {/* Fallback to an image with a play button to act as a video thumbnail */}
                  <img src="https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600" className="absolute inset-0 w-full h-full object-cover opacity-90" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center animate-pulse">
                      <Play className="w-5 h-5 text-white fill-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-white">
                    <span className="text-xs font-bold bg-black/40 px-2 py-1 rounded-md backdrop-blur-sm">Manali Trails</span>
                    <Video className="w-4 h-4 text-white/80" />
                  </div>
                </div>

                {/* 5. Center Right - Small floating image */}
                <div className="absolute top-[45%] right-[8%] w-24 h-24 rounded-full overflow-hidden shadow-xl border-4 border-vercel-violet/30 rotate-12 hover:rotate-0 hover:scale-125 transition-all duration-300 z-20">
                  <img src="https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=400" className="w-full h-full object-cover" />
                </div>

                {/* 6. Bottom Left - Landscape Image */}
                <div className="absolute bottom-[10%] left-[20%] w-36 h-24 rounded-xl overflow-hidden shadow-xl border-2 border-white/20 -rotate-3 hover:-rotate-12 hover:scale-110 transition-all duration-300 z-20">
                  <img src="https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=400" className="w-full h-full object-cover" />
                </div>

                {/* 7. Bottom Right - Portrait Image */}
                <div className="absolute bottom-[15%] right-[20%] w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 rotate-6 hover:rotate-12 hover:scale-110 transition-all duration-300 z-30">
                  <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400" className="w-full h-full object-cover" />
                </div>

                {/* Decorative floating blurred orbs for "swirl" effect */}
                <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-vercel-violet/30 rounded-full mix-blend-screen blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-neon-cyan/20 rounded-full mix-blend-screen blur-3xl animate-pulse delay-700" />

              </div>

              {/* Floating Live Badge */}
              <div className="absolute -bottom-6 -right-6 bg-card border border-border p-4 rounded-xl shadow-xl flex items-center gap-4 z-50">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Trending Live</p>
                  <p className="text-sm font-bold text-foreground">500+ exploring Goa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ 2. SIDE-BY-SIDE: SEASONAL & AI RECS ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left Column: Seasonal */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Sun className="w-7 h-7 text-yellow-500" />
              <h2 className="text-2xl font-bold text-foreground">Seasonal Picks</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {SEASONAL_RECS.map(rec => (
                <div key={rec.name} className="group relative rounded-2xl overflow-hidden border border-border aspect-square">
                  <img src={rec.img} alt={rec.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded text-xs text-white mb-2 font-medium">
                      {rec.temp} • Trending
                    </span>
                    <h3 className="text-lg font-bold text-white leading-tight mb-1">{rec.name}</h3>
                    <p className="text-xs text-white/80">{rec.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: AI Picks */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-vercel-violet" />
              <h2 className="text-2xl font-bold text-foreground">For You by AI</h2>
            </div>
            <div className="flex flex-col gap-4">
              {AI_RECS.map(rec => (
                <Link to="/assistant" key={rec.name} className="group flex items-center gap-4 p-3 rounded-2xl bg-card border border-border hover:border-vercel-violet/50 hover:shadow-md transition-all cursor-pointer">
                  <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 relative">
                    <img src={rec.img} alt={rec.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green-500 bg-green-500/10 px-2 py-0.5 rounded-sm">
                        {rec.score}% Match
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-1 group-hover:text-vercel-violet transition-colors">{rec.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">{rec.reason}</p>
                  </div>
                  <div className="pr-4 text-muted-foreground group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </Link>
              ))}
              <Link to="/assistant" className="w-full p-4 rounded-xl border-2 border-dashed border-border hover:border-vercel-violet/50 text-center text-sm font-semibold text-muted-foreground hover:text-vercel-violet transition-colors">
                + Generate a new custom itinerary
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════ 3. TRENDING HUB (3 Columns) ═══════════ */}
      <section className="w-full bg-secondary/30 py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground flex items-center justify-center gap-3">
              <TrendingUp className="w-8 h-8 text-vercel-violet" />
              The Trending Hub
            </h2>
            <p className="text-muted-foreground mt-2">Discover what everyone is exploring, booking, and reading right now.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Column 1: Trending States (From Explore Screenshot) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-bold text-lg flex items-center gap-2"><MapPin className="w-5 h-5" /> Top States</h3>
                <Link to="/explore" className="text-xs font-semibold text-vercel-violet hover:underline">View All</Link>
              </div>
              {TRENDING_STATES.map(state => (
                <Link to="/explore" key={state.name} className="flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <img src={state.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground group-hover:text-vercel-violet transition-colors">{state.name}</h4>
                    <p className="text-xs text-muted-foreground">{state.desc}</p>
                    <p className="text-[10px] font-medium text-vercel-violet mt-1">{state.places} popular places</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Column 2: Trending Cities */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-bold text-lg flex items-center gap-2"><Map className="w-5 h-5" /> Hot Destinations</h3>
              </div>
              <div className="grid gap-4">
                {(featuredCities && featuredCities.length ? featuredCities : TRENDING_CITIES).map((city: any) => (
                  <Link to={city._id ? `/city/${city._id}` : '/explore'} key={city._id || city.name} className="relative h-24 rounded-xl overflow-hidden group border border-border">
                    <img src={city.images?.[0] || city.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-center">
                      <h4 className="font-bold text-white text-lg">{city.name}</h4>
                      <div className="flex gap-2 mt-1">
                        <span className="text-[10px] bg-white/20 backdrop-blur-sm text-white px-2 py-0.5 rounded">{city.tags?.[0] || city.tag || 'AI Pick'}</span>
                        <span className="text-[10px] bg-vercel-violet/80 text-white px-2 py-0.5 rounded">{city.categories?.[0] || city.cost || 'Explore'}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: Latest Blogs (From Blog Screenshot) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-bold text-lg flex items-center gap-2"><BookOpen className="w-5 h-5" /> Travel Guides</h3>
                <Link to="/blog" className="text-xs font-semibold text-vercel-violet hover:underline">Read All</Link>
              </div>
              {((homepageBlogs && homepageBlogs.length ? homepageBlogs : LATEST_BLOGS) as any[]).map(blog => (
                <Link to="/blog" key={blog.title} className="flex gap-4 group">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <img src={blog.img} className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
                  </div>
                  <div className="py-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-vercel-violet bg-vercel-violet/10 px-2 py-0.5 rounded-full inline-block mb-1">
                        {blog.category}
                      </span>
                      <h4 className="font-bold text-sm text-foreground leading-tight group-hover:text-vercel-violet transition-colors line-clamp-2">
                        {blog.title}
                      </h4>
                    </div>
                    <span className="text-xs text-muted-foreground">{blog.readTime || blog.time || '5 min'} read</span>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════ 4. EXPLORE CATEGORIES ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-foreground mb-8">What's your vibe?</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(cat => (
            <Link key={cat.name} to="/explore" className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-vercel-violet/50 hover:-translate-y-1 hover:shadow-lg transition-all group cursor-pointer">
              <span className="text-4xl group-hover:scale-110 group-hover:rotate-6 transition-transform">{cat.emoji}</span>
              <span className="font-semibold text-sm text-foreground">{cat.name}</span>
              <span className="text-xs text-muted-foreground">{cat.count} places</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════ 5. TESTIMONIALS / REVIEWS ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 py-8 mb-16">
        <div className="bg-vercel-violet/5 rounded-3xl p-8 md:p-12 border border-vercel-violet/10">
          <div className="flex items-center gap-3 mb-8">
            <MessageCircle className="w-7 h-7 text-vercel-violet" />
            <h2 className="text-2xl font-bold text-foreground">What Explorers Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <Quote className="w-8 h-8 text-vercel-violet/20 mb-4" />
                <p className="text-sm text-foreground mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <p className="font-bold text-sm text-foreground">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.role}</p>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm font-bold ml-1">{review.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 6. MAP PLANNER CTA ═══════════ */}
      <section className="w-full max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-gradient-to-br from-vercel-violet to-neon-cyan p-[1px] shadow-2xl overflow-hidden group">
          <div className="bg-background/95 backdrop-blur-xl rounded-3xl p-8 md:p-12 relative overflow-hidden h-full">
            {/* Background Map Decoration */}
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none group-hover:scale-105 transition-transform duration-1000">
              <Map className="w-[400px] h-[400px] -translate-y-1/4 translate-x-1/4" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl font-extrabold text-foreground mb-4">Ready to ditch the spreadsheets?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let our AI build a day-by-day itinerary tailored to your vibe, budget, and timeline.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input placeholder="Leaving from..." className="flex-1 bg-card border border-border rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-vercel-violet text-foreground placeholder-muted-foreground shadow-inner" />
                <input placeholder="Going to..." className="flex-1 bg-card border border-border rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-vercel-violet text-foreground placeholder-muted-foreground shadow-inner" />
                <button className="bg-foreground text-background font-bold py-4 px-8 rounded-xl hover:scale-[1.02] transition-transform whitespace-nowrap shadow-lg">
                  Plan It Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
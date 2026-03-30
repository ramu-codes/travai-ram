import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { Search, SlidersHorizontal, MapPin, Star, ChevronRight, ArrowLeft, Hotel, UtensilsCrossed, Bus, Compass, ShoppingBag, Gem, Map, ArrowUpDown, ArrowUp, ArrowDown, Grid3X3, List, Heart, Share2, X, Play, Image as ImageIcon, Video, ExternalLink, ChevronLeft, Filter, Clock, IndianRupee, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import Footer from '../components/layout/Footer';

/* ════════════════════════════════════════════════════════════════════════════ */
/*                               DATA                                         */
/* ════════════════════════════════════════════════════════════════════════════ */

const STATES_DATA = [
  { slug: 'rajasthan', name: 'Rajasthan', tagline: 'Land of Kings — Heritage, Forts & Desert Safaris', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', places: 24, category: 'Historical', bestSeason: 'Winter', famous: 'Jaipur, Udaipur, Jaisalmer' },
  { slug: 'kerala', name: 'Kerala', tagline: "God's Own Country — Backwaters, Spice & Serenity", img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=800', places: 18, category: 'Nature', bestSeason: 'Winter', famous: 'Alleppey, Munnar, Kochi' },
  { slug: 'himachal-pradesh', name: 'Himachal Pradesh', tagline: 'Snow Peaks, Temples & Mountain Trails', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=800', places: 21, category: 'Mountains', bestSeason: 'Summer', famous: 'Manali, Shimla, Dharamsala' },
  { slug: 'goa', name: 'Goa', tagline: 'Beaches, Nightlife & Portuguese Charm', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', places: 15, category: 'Beaches', bestSeason: 'Winter', famous: 'Baga, Calangute, Panjim' },
  { slug: 'tamil-nadu', name: 'Tamil Nadu', tagline: 'Ancient Temples, Dance & Dosa', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', places: 20, category: 'Historical', bestSeason: 'Any', famous: 'Chennai, Madurai, Ooty' },
  { slug: 'uttarakhand', name: 'Uttarakhand', tagline: 'Dev Bhoomi — Yoga, Rivers & Himalayan Peace', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', places: 16, category: 'Spiritual', bestSeason: 'Summer', famous: 'Rishikesh, Nainital, Mussoorie' },
  { slug: 'maharashtra', name: 'Maharashtra', tagline: 'Mumbai, Pune, Forts & Coastal Konkan', img: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800', places: 22, category: 'Historical', bestSeason: 'Winter', famous: 'Mumbai, Pune, Lonavala' },
  { slug: 'karnataka', name: 'Karnataka', tagline: 'Bengaluru, Coorg, Hampi & Western Ghats', img: 'https://images.unsplash.com/photo-1600100397608-df4f7238d163?w=800', places: 19, category: 'Nature', bestSeason: 'Any', famous: 'Bengaluru, Coorg, Hampi' },
];

interface PlaceData {
  name: string; slug: string; img: string; rating: number; budget: string;
  category: string; tags: string[]; description?: string;
  youtube?: string; gallery?: string[];
  hotels?: { name: string; price: string; rating: number; tier: string }[];
  foods?: { name: string; price: string; veg: boolean; famous: string }[];
  transport?: { type: string; from: string; cost: string; time: string }[];
  bestTime?: string; safetyRating?: string; avgCost?: string;
  culture?: string[]; tips?: string[];
}

const STATE_PLACES: Record<string, PlaceData[]> = {
  'goa': [
    { name: 'Baga Beach', slug: 'baga-beach', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', rating: 4.5, budget: 'Budget', category: 'Place', tags: ['Beach', 'Nightlife'], description: 'One of the most popular beaches in North Goa, known for vibrant nightlife, water sports, and beach shacks serving delicious seafood.', youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ', gallery: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800', 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800'], hotels: [{ name: 'GoStops Goa', price: '₹800/night', rating: 4.3, tier: 'Budget' }, { name: 'Baga Hideout', price: '₹2,500/night', rating: 4.5, tier: 'Mid-range' }, { name: 'Taj Holiday Village', price: '₹12,000/night', rating: 4.8, tier: 'Luxury' }], foods: [{ name: 'Fish Curry Rice', price: '₹250', veg: false, famous: 'Must-try Goan staple' }, { name: 'Bebinca', price: '₹150', veg: true, famous: 'Traditional Goan dessert' }, { name: 'Prawn Balchão', price: '₹350', veg: false, famous: 'Spicy prawn delicacy' }], transport: [{ type: 'Flight', from: 'Delhi', cost: '₹3,500', time: '2h 30m' }, { type: 'Train', from: 'Mumbai', cost: '₹800', time: '12h' }, { type: 'Local', from: 'Panjim', cost: '₹50', time: '30 min' }], bestTime: 'October to March', safetyRating: 'Very Safe', avgCost: '₹2,000–5,000/day', culture: ['Portuguese heritage', 'Catholic festivals', 'Carnival celebrations', 'Feni local drink'], tips: ['Visit during weekdays for fewer crowds', 'Bargain with water sports vendors', 'Try Saturday Night Market at Arpora', 'Rent a scooter for ₹300/day'] },
    { name: 'Fort Aguada', slug: 'fort-aguada', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', rating: 4.3, budget: 'Budget', category: 'Place', tags: ['Heritage', 'Photography'], description: 'A well-preserved 17th-century Portuguese fort with panoramic views of the Arabian Sea and a historic lighthouse.', youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ', gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'], bestTime: 'October to March', safetyRating: 'Safe', avgCost: '₹500–1,500/day' },
    { name: 'Dudhsagar Waterfalls', slug: 'dudhsagar', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=800', rating: 4.7, budget: 'Medium', category: 'Activity', tags: ['Adventure', 'Nature'], description: 'A four-tiered waterfall located on the Mandovi River, one of India\'s tallest at 310 meters.', youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ', gallery: ['https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=800'], bestTime: 'November to February', safetyRating: 'Moderate', avgCost: '₹1,500–3,000/trip' },
    { name: 'Taj Fort Aguada Resort', slug: 'taj-resort', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800', rating: 4.8, budget: 'Luxury', category: 'Accommodation', tags: ['5-Star', 'Pool', 'Spa'], description: 'A luxury beachfront property built inside a 16th-century Portuguese fortress.', bestTime: 'Year-round', safetyRating: 'Very Safe', avgCost: '₹12,000–25,000/night' },
    { name: 'Curlies Beach Shack', slug: 'curlies', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', rating: 4.2, budget: 'Budget', category: 'Food', tags: ['Seafood', 'Vibe', 'Live Music'], description: 'Famous beach shack in Anjuna known for live music, psychedelic vibes and great food.' },
    { name: 'Panjim Market', slug: 'panjim-market', img: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', rating: 4.0, budget: 'Budget', category: 'Shop', tags: ['Spices', 'Souvenirs'], description: 'The main market in Goa\'s capital — perfect for cashew nuts, spices, and local souvenirs.' },
  ],
  'rajasthan': [
    { name: 'Hawa Mahal', slug: 'hawa-mahal', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', rating: 4.6, budget: 'Budget', category: 'Place', tags: ['Heritage', 'Photography'], description: 'Iconic five-storey palace built in 1799, designed like a honeycomb with 953 small windows for royal women to observe street life.', youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ', gallery: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800'], hotels: [{ name: 'Zostel Jaipur', price: '₹600/night', rating: 4.2, tier: 'Budget' }, { name: 'Rambagh Palace', price: '₹35,000/night', rating: 4.9, tier: 'Luxury' }], foods: [{ name: 'Dal Baati Churma', price: '₹200', veg: true, famous: 'Rajasthani signature dish' }, { name: 'Laal Maas', price: '₹400', veg: false, famous: 'Spicy mutton curry' }], transport: [{ type: 'Flight', from: 'Delhi', cost: '₹2,500', time: '1h' }, { type: 'Train', from: 'Delhi', cost: '₹500', time: '5h' }], bestTime: 'October to March', safetyRating: 'Safe', avgCost: '₹1,500–4,000/day', culture: ['Rajput heritage', 'Colorful turbans', 'Folk music', 'Puppet shows'], tips: ['Visit early morning for best photos', 'Entry fee is just ₹50', 'Combine with City Palace tour', 'Hire a guide for ₹200'] },
    { name: 'Amber Fort', slug: 'amber-fort', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800', rating: 4.7, budget: 'Budget', category: 'Place', tags: ['Fort', 'History'], description: 'Magnificent fort-palace complex blending Hindu and Mughal architecture, located on a hilltop overlooking Maota Lake.', youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ', gallery: ['https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800'], bestTime: 'October to March', safetyRating: 'Safe', avgCost: '₹1,000–2,500/day' },
    { name: 'Sam Sand Dunes', slug: 'sam-dunes', img: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800', rating: 4.5, budget: 'Medium', category: 'Activity', tags: ['Desert', 'Camel Ride', 'Camping'], description: 'Experience the Thar Desert with camel rides, desert camping, and stunning sunsets at these golden dunes near Jaisalmer.' },
    { name: 'Rambagh Palace', slug: 'rambagh', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800', rating: 4.9, budget: 'Luxury', category: 'Accommodation', tags: ['Palace', 'Heritage', 'Royal'], description: 'Former residence of the Maharaja of Jaipur, now a taj luxury hotel with royal gardens and opulent suites.' },
  ],
  'kerala': [
    { name: 'Alleppey Backwaters', slug: 'alleppey', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=800', rating: 4.8, budget: 'Medium', category: 'Place', tags: ['Backwaters', 'Houseboat', 'Nature'], description: 'Known as "Venice of the East", cruise through Kerala\'s enchanting backwater network on a traditional houseboat.', youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ', gallery: ['https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=800'], bestTime: 'September to March', safetyRating: 'Very Safe', avgCost: '₹5,000–15,000/day' },
    { name: 'Munnar Tea Gardens', slug: 'munnar', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', rating: 4.7, budget: 'Medium', category: 'Place', tags: ['Hill Station', 'Tea', 'Nature'], description: 'Rolling tea plantations covering misty hills — India\'s most scenic hill station with cooler climate year-round.' },
  ],
  'himachal-pradesh': [
    { name: 'Rohtang Pass', slug: 'rohtang-pass', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=800', rating: 4.6, budget: 'Medium', category: 'Place', tags: ['Snow', 'Adventure', 'Scenic'], description: 'High mountain pass on the eastern Pir Panjal Range at 3,978 metres, gateway to Lahaul and Spiti valleys.', youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ', gallery: ['https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=800'], bestTime: 'June to October', safetyRating: 'Moderate', avgCost: '₹2,500–5,000/trip' },
    { name: 'Mall Road Shimla', slug: 'mall-road-shimla', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', rating: 4.3, budget: 'Budget', category: 'Place', tags: ['Colonial', 'Shopping', 'Walking'], description: 'The main promenade of Shimla, lined with shops, restaurants, and British colonial architecture.' },
  ],
};

const defaultPlaces: PlaceData[] = [
  { name: 'Top Attraction', slug: 'top-attraction', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', rating: 4.5, budget: 'Medium', category: 'Place', tags: ['Popular', 'Must-Visit'], description: 'A must-visit attraction in this state.' },
];

const PLACE_CATEGORIES = [
  { id: 'All', label: 'All', icon: <Compass className="w-4 h-4" /> },
  { id: 'Place', label: 'Places', icon: <MapPin className="w-4 h-4" /> },
  { id: 'Accommodation', label: 'Stay', icon: <Hotel className="w-4 h-4" /> },
  { id: 'Activity', label: 'Activities', icon: <Compass className="w-4 h-4" /> },
  { id: 'Food', label: 'Food', icon: <UtensilsCrossed className="w-4 h-4" /> },
  { id: 'Shop', label: 'Shopping', icon: <ShoppingBag className="w-4 h-4" /> },
  { id: 'Hidden Gem', label: 'Hidden Gems', icon: <Gem className="w-4 h-4" /> },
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

/* ════════════════════════════════════════════════════════════════════════════ */
/*                           CITY / PLACE DETAIL                              */
/* ════════════════════════════════════════════════════════════════════════════ */

function PlaceDetail({ stateSlug, placeSlug }: { stateSlug: string; placeSlug: string }) {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [showFullGallery, setShowFullGallery] = useState(false);
  const [activeInfoTab, setActiveInfoTab] = useState<'overview' | 'hotels' | 'food' | 'transport' | 'tips'>('overview');

  const stateInfo = STATES_DATA.find(s => s.slug === stateSlug);
  const places = STATE_PLACES[stateSlug] || defaultPlaces;
  const place = places.find(p => p.slug === placeSlug);

  if (!place || !stateInfo) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="text-center space-y-4">
          <p className="text-6xl">🔍</p>
          <h2 className="text-2xl font-bold text-foreground">Place not found</h2>
          <Link to={`/explore/${stateSlug}`} className="text-vercel-violet hover:underline">← Back to {stateInfo?.name || 'explore'}</Link>
        </div>
      </div>
    );
  }

  const gallery = place.gallery || [place.img];

  return (
    <div className="w-full flex-1 flex flex-col bg-background">
      {/* ── Hero with Image Gallery ── */}
      <section className="relative w-full h-[60vh] md:h-[70vh]">
        <img src={gallery[activeGalleryIdx]} alt={place.name} className="w-full h-full object-cover transition-all duration-700 ease-in-out" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-black/30" />

        {/* Nav & Breadcrumbs */}
        <div className="absolute top-6 left-6 z-10">
          <Link to={`/explore/${stateSlug}`} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white text-sm font-bold hover:bg-black/50 transition-colors shadow-lg">
            <ArrowLeft className="w-4 h-4" /> Back to {stateInfo.name}
          </Link>
        </div>

        {/* Gallery Controls */}
        {gallery.length > 1 && (
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10 bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
            {gallery.map((_, i) => (
              <button key={i} onClick={() => setActiveGalleryIdx(i)} className={`w-2 h-2 rounded-full transition-all ${i === activeGalleryIdx ? 'w-6 bg-white' : 'bg-white/50 hover:bg-white/80'}`} />
            ))}
          </div>
        )}

        {/* Gallery arrows */}
        {gallery.length > 1 && (
          <>
            <button onClick={() => setActiveGalleryIdx(i => (i - 1 + gallery.length) % gallery.length)} className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-vercel-violet transition-colors z-10">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={() => setActiveGalleryIdx(i => (i + 1) % gallery.length)} className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-vercel-violet transition-colors z-10">
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* View all button */}
        {gallery.length > 1 && (
          <button onClick={() => setShowFullGallery(true)} className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/30 backdrop-blur-md border border-white/10 text-white text-sm font-bold hover:bg-black/50 transition-colors z-10 shadow-lg">
            <ImageIcon className="w-4 h-4" /> View Gallery ({gallery.length})
          </button>
        )}

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {place.tags.map(tag => <span key={tag} className="text-[11px] px-3 py-1.5 rounded-lg bg-vercel-violet border border-vercel-violet/50 text-white font-black uppercase tracking-wider shadow-sm">{tag}</span>)}
              </div>
              <h1 className="text-4xl md:text-7xl font-black text-white drop-shadow-2xl tracking-tight leading-tight">{place.name}</h1>
              <p className="text-white/90 text-lg flex items-center gap-2 mt-2 font-medium drop-shadow-md"><MapPin className="w-5 h-5 text-vercel-violet" /> {stateInfo.name}, India</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-3 rounded-2xl text-white shadow-xl">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow-sm" />
                <span className="font-bold text-lg">{place.rating}</span>
              </div>
              <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-3 rounded-2xl text-white shadow-xl flex items-center gap-2 font-bold">
                <IndianRupee className="w-5 h-5 text-green-400" /> {place.budget}
              </div>
              <button className="p-3.5 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 text-white hover:bg-red-500 hover:border-red-500 transition-all shadow-xl group"><Heart className="w-5 h-5 group-hover:fill-white" /></button>
              <button className="p-3.5 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 text-white hover:bg-vercel-violet hover:border-vercel-violet transition-all shadow-xl"><Share2 className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Full Gallery Modal ── */}
      {showFullGallery && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 transition-opacity" onClick={() => setShowFullGallery(false)}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors bg-black/50"><X className="w-8 h-8" /></button>
          <div className="w-full max-w-6xl max-h-full overflow-y-auto scrollbar-hide" onClick={e => e.stopPropagation()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {gallery.map((img, i) => (
                <div key={i} className="relative group rounded-2xl overflow-hidden cursor-pointer aspect-video md:aspect-square" onClick={() => { setActiveGalleryIdx(i); setShowFullGallery(false); }}>
                   <img src={img} alt={`${place.name} ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-vercel-violet/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <ImageIcon className="w-8 h-8 text-white drop-shadow-lg" />
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Quick Info Cards ── */}
      <section className="max-w-7xl mx-auto w-full px-4 -mt-6 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Best Time to Visit', value: place.bestTime || 'Any Season', icon: Clock, color: 'text-blue-500 bg-blue-500/10 border-blue-500/20' },
            { label: 'Safety Rating', value: place.safetyRating || 'Safe', icon: Compass, color: 'text-green-500 bg-green-500/10 border-green-500/20' },
            { label: 'Average Cost', value: place.avgCost || '₹2,000/day', icon: IndianRupee, color: 'text-amber-500 bg-amber-500/10 border-amber-500/20' },
            { label: 'Category', value: place.category, icon: MapPin, color: 'text-vercel-violet bg-vercel-violet/10 border-vercel-violet/20' },
          ].map(info => (
            <div key={info.label} className={`px-5 py-4 rounded-2xl bg-card border shadow-lg flex flex-col md:flex-row items-start md:items-center gap-4 hover:-translate-y-1 transition-transform ${info.color.split(' ')[2]}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${info.color.split(' ').slice(0, 2).join(' ')}`}>
                <info.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{info.label}</p>
                <p className="text-base font-black text-foreground">{info.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tabs Content Area ── */}
      <section className="max-w-7xl mx-auto w-full px-4 mt-12 mb-20">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide border-b border-border/50">
          {(['overview', 'hotels', 'food', 'transport', 'tips'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveInfoTab(tab)}
              className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all shadow-sm flex items-center gap-2 border ${activeInfoTab === tab ? 'bg-foreground text-background border-foreground' : 'bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground'}`}
            >
              {tab === 'overview' && '📋 Overview'}
              {tab === 'hotels' && `🏨 Accommodations (${place.hotels?.length || 0})`}
              {tab === 'food' && `🍛 Local Food (${place.foods?.length || 0})`}
              {tab === 'transport' && `🚌 Transport (${place.transport?.length || 0})`}
              {tab === 'tips' && `💡 Tips (${place.tips?.length || 0})`}
            </button>
          ))}
        </div>

        <div className="py-8">
          {/* Overview */}
          {activeInfoTab === 'overview' && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {/* Description */}
                <div>
                  <h2 className="text-2xl font-black text-foreground mb-3">About {place.name}</h2>
                  <p className="text-muted-foreground leading-relaxed">{place.description || 'A popular destination worth exploring.'}</p>
                </div>

                {/* YouTube */}
                {place.youtube && (
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                      <Video className="w-5 h-5 text-red-500" /> Video Guide
                    </h3>
                    <div className="rounded-2xl overflow-hidden border border-border aspect-video">
                      <iframe
                        src={place.youtube}
                        title={`${place.name} video`}
                        className="w-full h-full"
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                    </div>
                  </div>
                )}

                {/* Culture */}
                {place.culture && place.culture.length > 0 && (
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-3">🎭 Local Culture</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {place.culture.map(c => (
                        <div key={c} className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
                          <span className="text-lg">✨</span>
                          <span className="text-sm text-foreground">{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Side card */}
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-vercel-violet/10 to-neon-cyan/5 border border-vercel-violet/20">
                  <h4 className="font-bold text-foreground mb-3">🤖 AI Travel Plan</h4>
                  <p className="text-sm text-muted-foreground mb-4">Get a complete AI-generated itinerary including this place.</p>
                  <Link to={`/assistant?q=${encodeURIComponent(`Plan a trip to ${place.name}, ${stateInfo.name}`)}`} className="block w-full text-center bg-gradient-to-r from-vercel-violet to-vercel-violet text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity text-sm">
                    <Sparkles className="w-4 h-4 inline mr-1" /> Generate Itinerary
                  </Link>
                </div>

                <div className="p-5 rounded-2xl bg-card border border-border">
                  <h4 className="font-bold text-foreground mb-3">📍 Nearby Places</h4>
                  <div className="space-y-2">
                    {places.filter(p => p.slug !== placeSlug).slice(0, 4).map(p => (
                      <Link key={p.slug} to={`/explore/${stateSlug}/${p.slug}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-colors">
                        <img src={p.img} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">{p.name}</p>
                          <p className="text-xs text-muted-foreground">⭐ {p.rating}</p>
                        </div>
                        <ChevronRight className="w-3 h-3 text-muted-foreground" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Hotels */}
          {activeInfoTab === 'hotels' && (
            <div className="space-y-4">
              {(place.hotels && place.hotels.length > 0) ? place.hotels.map((h, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border hover:border-vercel-violet/30 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0"><Hotel className="w-6 h-6 text-blue-500" /></div>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{h.name}</p>
                    <p className="text-xs text-muted-foreground">{h.tier}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{h.price}</p>
                    <p className="text-xs text-yellow-500">⭐ {h.rating}</p>
                  </div>
                </div>
              )) : <p className="text-muted-foreground text-center py-8">No hotel data available yet.</p>}
            </div>
          )}

          {/* Food */}
          {activeInfoTab === 'food' && (
            <div className="grid md:grid-cols-2 gap-4">
              {(place.foods && place.foods.length > 0) ? place.foods.map((f, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border">
                  <span className="text-3xl">{f.veg ? '🥬' : '🍗'}</span>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{f.name}</p>
                    <p className="text-xs text-muted-foreground">{f.famous}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{f.price}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${f.veg ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>{f.veg ? 'Veg' : 'Non-Veg'}</span>
                  </div>
                </div>
              )) : <p className="text-muted-foreground text-center py-8 col-span-2">No food data available yet.</p>}
            </div>
          )}

          {/* Transport */}
          {activeInfoTab === 'transport' && (
            <div className="space-y-4">
              {(place.transport && place.transport.length > 0) ? place.transport.map((t, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                    {t.type === 'Flight' ? '✈️' : t.type === 'Train' ? '🚂' : t.type === 'Bus' ? '🚌' : '🚗'}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{t.type}</p>
                    <p className="text-xs text-muted-foreground">From {t.from}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{t.cost}</p>
                    <p className="text-xs text-muted-foreground">{t.time}</p>
                  </div>
                </div>
              )) : <p className="text-muted-foreground text-center py-8">No transport data available yet.</p>}
            </div>
          )}

          {/* Tips */}
          {activeInfoTab === 'tips' && (
            <div className="grid md:grid-cols-2 gap-3">
              {(place.tips && place.tips.length > 0) ? place.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-card border border-border">
                  <span className="text-lg shrink-0">💡</span>
                  <p className="text-sm text-foreground leading-relaxed">{tip}</p>
                </div>
              )) : <p className="text-muted-foreground text-center py-8 col-span-2">No tips available yet.</p>}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════ */
/*                           STATE DETAIL                                     */
/* ════════════════════════════════════════════════════════════════════════════ */

function StateDetail({ stateSlug }: { stateSlug: string }) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');
  const [budgetFilter, setBudgetFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const stateInfo = STATES_DATA.find(s => s.slug === stateSlug);
  const places = STATE_PLACES[stateSlug] || defaultPlaces;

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
    });
    return list;
  }, [search, activeCategory, sortBy, budgetFilter, places]);

  if (!stateInfo) return <div className="p-12 text-center text-foreground font-bold text-xl">State not found</div>;

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Hero */}
      <section className="relative w-full h-[45vh] md:h-[55vh] overflow-hidden">
        <img src={stateInfo.img} alt={stateInfo.name} className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />
        <div className="absolute top-6 left-6 z-10">
          <Link to="/explore" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-md text-white text-sm font-bold hover:bg-black/60 transition-colors shadow-sm">
            <ArrowLeft className="w-4 h-4" /> All States
          </Link>
        </div>
        <div className="absolute bottom-10 left-0 right-0 px-6">
          <div className="max-w-7xl mx-auto text-center md:text-left transition-all">
            <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-xl tracking-tight mb-2">{stateInfo.name}</h1>
            <p className="text-white/80 text-lg md:text-xl mt-2 max-w-2xl font-medium drop-shadow-md">{stateInfo.tagline}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6">
              <span className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white/20 backdrop-blur-md text-white text-sm font-bold shadow-sm">📍 {stateInfo.places} places</span>
              <span className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white/20 backdrop-blur-md text-white text-sm font-bold shadow-sm">🌤️ Best: {stateInfo.bestSeason}</span>
              <span className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-vercel-violet/80 backdrop-blur-md text-white text-sm font-bold shadow-sm">🏷️ {stateInfo.category}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full flex flex-col md:flex-row gap-8">
        
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)} 
          className="md:hidden flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-card border border-border shadow-sm font-bold text-foreground active:scale-[0.98] transition-all"
        >
          <Filter className="w-5 h-5" /> Filter & Sorting
        </button>

        {/* Left Sidebar */}
        <aside className={`w-full md:w-72 shrink-0 transition-all duration-300 ease-in-out ${isMobileFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="sticky top-24 space-y-6">
            <div className="p-6 rounded-2xl bg-card/80 backdrop-blur-xl border border-border/50 shadow-lg">
              <h3 className="font-bold text-xl text-foreground mb-6 flex items-center gap-2 border-b border-border pb-4">
                <SlidersHorizontal className="w-5 h-5 text-vercel-violet"/> Filters & Sorting
              </h3>
              
              <div className="space-y-5">
                {/* Search */}
                <div>
                  <label className="text-sm font-bold text-foreground mb-2 block">Search {stateInfo.name}</label>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Places, activities..." className="w-full pl-10 pr-4 py-2.5 bg-background border border-border text-foreground rounded-xl text-sm outline-none focus:ring-2 focus:ring-vercel-violet transition-shadow" />
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label className="text-sm font-bold text-foreground mb-2 block">Budget Tier</label>
                  <select value={budgetFilter} onChange={e => setBudgetFilter(e.target.value)} className="w-full bg-background border border-border text-foreground rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-vercel-violet transition-shadow cursor-pointer appearance-none">
                    <option value="All">💰 All Budgets</option>
                    {FILTERS.budget.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                {/* Sort */}
                <div>
                   <label className="text-sm font-bold text-foreground mb-2 block">Sort By</label>
                   <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="w-full bg-background border border-border text-foreground rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-vercel-violet transition-shadow cursor-pointer appearance-none">
                     {SORT_OPTIONS.filter(s => s.id.startsWith('rating') || s.id.startsWith('name')).map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                   </select>
                </div>

                {/* Clear Filters */}
                <button 
                  onClick={() => { setSearch(''); setActiveCategory('All'); setBudgetFilter('All'); setSortBy('rating-desc'); }} 
                  className="w-full py-3 mt-4 text-sm bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl font-bold transition-colors"
                >
                   Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
            {/* Top category pills */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide flex-1">
              {PLACE_CATEGORIES.map(cat => (
                <button 
                  key={cat.id} 
                  onClick={() => setActiveCategory(cat.id)} 
                  className={`px-5 py-2.5 rounded-[2rem] text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${activeCategory === cat.id ? 'bg-vercel-violet text-white border-vercel-violet shadow-md' : 'bg-card border-border text-foreground hover:bg-vercel-violet/10 hover:border-vercel-violet/30'}`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* View toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-sm font-semibold text-muted-foreground bg-secondary px-3 py-1.5 rounded-lg border border-border">{filtered.length} results</span>
              <div className="flex gap-1 bg-secondary rounded-xl border border-border p-1">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}><Grid3X3 className="w-4 h-4" /></button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}><List className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          {/* Grid View */}
          {viewMode === 'grid' && (
            <div className="flex flex-wrap gap-5">
              {filtered.map(place => (
                <Link to={`/explore/${stateSlug}/${place.slug}`} key={place.slug} className="group flex-grow basis-[300px] min-w-[280px] max-w-full rounded-2xl bg-card border border-border overflow-hidden hover:border-vercel-violet/40 hover:shadow-2xl transition-all duration-300">
                  <div className="h-52 relative overflow-hidden">
                    <img src={place.img} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap">
                      {place.tags.slice(0, 2).map(tag => <span key={tag} className="text-[10px] px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white font-bold shadow-sm">{tag}</span>)}
                    </div>
                    <span className="absolute top-4 right-4 text-xs px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white font-bold shadow-sm">{place.budget}</span>
                    {place.youtube && <span className="absolute bottom-4 right-4 text-xs px-3 py-1.5 rounded-full bg-red-500 text-white font-bold flex items-center gap-1 shadow-md"><Play className="w-3.5 h-3.5" /> Video</span>}
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-vercel-violet transition-colors mb-1 truncate">{place.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{place.description || 'Explore this amazing destination.'}</p>
                    <div className="flex items-center justify-between mt-4 border-t border-border pt-3">
                      <span className="flex items-center gap-1 text-sm font-bold text-foreground"><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> {place.rating}</span>
                      <span className="text-sm text-vercel-violet font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">Details <ChevronRight className="w-4 h-4" /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* List View */}
          {viewMode === 'list' && (
            <div className="space-y-4">
              {filtered.map(place => (
                <Link to={`/explore/${stateSlug}/${place.slug}`} key={place.slug} className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-card border border-border hover:border-vercel-violet/40 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-full sm:w-40 h-40 sm:h-28 rounded-xl overflow-hidden shrink-0 relative">
                    <img src={place.img} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    {place.youtube && <div className="absolute inset-0 bg-black/20 flex items-center justify-center"><Video className="w-6 h-6 text-white drop-shadow-md" /></div>}
                  </div>
                  <div className="flex-1 min-w-0 w-full">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-vercel-violet transition-colors truncate">{place.name}</h3>
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-secondary text-foreground font-bold shrink-0">{place.budget}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{place.description || 'Explore this destination.'}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {place.tags.slice(0, 3).map(tag => <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full bg-vercel-violet/10 text-vercel-violet font-bold">{tag}</span>)}
                      <div className="flex items-center gap-1 text-sm font-bold text-foreground ml-auto"><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> {place.rating}</div>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-secondary group-hover:bg-vercel-violet/10 shrink-0 transition-colors">
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-vercel-violet transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-32 bg-card rounded-3xl border border-border border-dashed mt-4">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                 <MapPin className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-black text-foreground mb-3">No places found</h3>
              <p className="text-muted-foreground text-lg mb-6">We couldn't find any destinations matching your criteria in {stateInfo.name}.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('All'); setBudgetFilter('All'); }} className="px-6 py-3 bg-vercel-violet text-white font-bold rounded-xl shadow-md hover:opacity-90 transition-opacity">
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════ */
/*                         MAIN EXPLORE PAGE                                  */
/* ════════════════════════════════════════════════════════════════════════════ */

export default function Explore() {
  const { stateSlug, placeSlug } = useParams();

  // Route: /explore/:stateSlug/:placeSlug → city detail
  if (stateSlug && placeSlug) return <PlaceDetail stateSlug={stateSlug} placeSlug={placeSlug} />;
  // Route: /explore/:stateSlug → state detail
  if (stateSlug) return <StateDetail stateSlug={stateSlug} />;

  return <ExploreMain />;
}

function ExploreMain() {
  const { t } = useAppStore();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('places-desc');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [seasonFilter, setSeasonFilter] = useState('All');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredStates = useMemo(() => {
    let list = [...STATES_DATA];
    if (search) list = list.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.famous.toLowerCase().includes(search.toLowerCase()) || s.tagline.toLowerCase().includes(search.toLowerCase()));
    if (categoryFilter !== 'All') list = list.filter(s => s.category === categoryFilter);
    if (seasonFilter !== 'All') list = list.filter(s => s.bestSeason === seasonFilter || s.bestSeason === 'Any');

    const [field, dir] = sortBy.split('-');
    list.sort((a, b) => {
      if (field === 'name') return dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      if (field === 'places') return dir === 'desc' ? b.places - a.places : a.places - b.places;
      return 0;
    });
    return list;
  }, [search, sortBy, categoryFilter, seasonFilter]);

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-vercel-violet/5 via-background to-neon-cyan/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black text-foreground mb-3 tracking-tight">Explore India <br className="md:hidden" /><span className="text-vercel-violet">By State & Cities</span></h1>
          <p className="text-muted-foreground text-lg max-w-2xl">Discover 28 states, 8 union territories, and thousands of incredible destinations curated just for you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full flex flex-col md:flex-row gap-8">
        
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)} 
          className="md:hidden flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-card border border-border shadow-sm font-bold text-foreground active:scale-[0.98] transition-all"
        >
          <Filter className="w-5 h-5" /> Filter & Sorting
        </button>

        {/* Left Sidebar */}
        <aside className={`w-full md:w-72 shrink-0 transition-all duration-300 ease-in-out ${isMobileFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="sticky top-24 space-y-6">
            <div className="p-6 rounded-2xl bg-card/80 backdrop-blur-xl border border-border/50 shadow-lg">
              <h3 className="font-bold text-xl text-foreground mb-6 flex items-center gap-2 border-b border-border pb-4">
                <SlidersHorizontal className="w-5 h-5 text-vercel-violet"/> Filters & Sorting
              </h3>
              
              <div className="space-y-5">
                {/* Search */}
                <div>
                  <label className="text-sm font-bold text-foreground mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="States, places..." className="w-full pl-10 pr-4 py-2.5 bg-background border border-border text-foreground rounded-xl text-sm outline-none focus:ring-2 focus:ring-vercel-violet transition-shadow" />
                  </div>
                </div>

                {/* Season */}
                <div>
                  <label className="text-sm font-bold text-foreground mb-2 block">Best Season</label>
                  <select value={seasonFilter} onChange={e => setSeasonFilter(e.target.value)} className="w-full bg-background border border-border text-foreground rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-vercel-violet transition-shadow cursor-pointer appearance-none">
                    <option value="All">🌤️ All Seasons</option>
                    {FILTERS.season.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Sort */}
                <div>
                   <label className="text-sm font-bold text-foreground mb-2 block">Sort By</label>
                   <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="w-full bg-background border border-border text-foreground rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-vercel-violet transition-shadow cursor-pointer appearance-none">
                     {SORT_OPTIONS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                   </select>
                </div>

                {/* Clear Filters */}
                <button 
                  onClick={() => { setSearch(''); setCategoryFilter('All'); setSeasonFilter('All'); setSortBy('places-desc'); }} 
                  className="w-full py-3 mt-4 text-sm bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl font-bold transition-colors"
                >
                   Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          
          {/* Top category pills */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {['All', ...FILTERS.category].map(c => (
              <button 
                key={c} 
                onClick={() => setCategoryFilter(c)} 
                className={`px-6 py-2.5 rounded-[2rem] text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${categoryFilter === c ? 'bg-vercel-violet text-white border-vercel-violet shadow-md' : 'bg-card border-border text-foreground hover:bg-vercel-violet/10 hover:border-vercel-violet/30'}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mb-6">
             <span className="text-sm font-semibold text-muted-foreground bg-secondary px-3 py-1.5 rounded-lg border border-border">Showing {filteredStates.length} amazing states</span>
          </div>

          {/* Dynamic Flex/Masonry Grid Layout */}
          {/* We use flex-wrap with a basis, so items in a non-full row will stretch out (grow) */}
          <div className="flex flex-wrap gap-5">
            {filteredStates.map(state => (
              <Link to={`/explore/${state.slug}`} key={state.slug} className="group flex-grow basis-[300px] min-w-[280px] max-w-full rounded-2xl bg-card border border-border overflow-hidden hover:border-vercel-violet/40 hover:shadow-2xl transition-all duration-300">
                <div className="h-56 relative overflow-hidden">
                  <img src={state.img} alt={state.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white font-bold shadow-sm">{state.category}</span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="text-xs px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white font-bold shadow-sm">🌤️ {state.bestSeason}</span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className="text-2xl font-black drop-shadow-md">{state.name}</h3>
                    <p className="text-sm text-white/80 line-clamp-1 mt-1 font-medium">{state.tagline}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><MapPin className="w-4 h-4 text-vercel-violet" /> {state.places} popular places</span>
                    <span className="text-sm font-bold text-vercel-violet flex items-center gap-1 group-hover:translate-x-1 transition-transform">Explore <ChevronRight className="w-4 h-4" /></span>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-3 border border-border/50">
                     <p className="text-xs text-foreground/80 font-medium">Famous for: <span className="font-bold text-foreground">{state.famous}</span></p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredStates.length === 0 && (
            <div className="text-center py-32 bg-card rounded-3xl border border-border border-dashed mt-4">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                 <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-black text-foreground mb-3">No states found</h3>
              <p className="text-muted-foreground text-lg mb-6">We couldn't find any destinations matching your criteria.</p>
              <button onClick={() => { setSearch(''); setCategoryFilter('All'); setSeasonFilter('All'); }} className="px-6 py-3 bg-vercel-violet text-white font-bold rounded-xl shadow-md hover:opacity-90 transition-opacity">
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}


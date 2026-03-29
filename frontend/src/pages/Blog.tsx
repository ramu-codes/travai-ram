import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Clock, Search, SlidersHorizontal, ArrowUpDown, Eye, Heart, Calendar, User, TrendingUp } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import Footer from '../components/layout/Footer';

const BLOGS = [
  { slug: 'discover-agra', title: "Discover Agra's Timeless Charm", excerpt: 'Agra, a city in northern India, is a treasure trove of history, romance, and culture. As I stepped off the train, I was enveloped by the city\'s vibrant energy...', category: 'Culture', readTime: '5 min', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600', author: 'TravAI Team', date: '2026-03-25', views: 2340 },
  { slug: 'stress-free-vacation', title: 'How to Plan a Stress Free Vacation? Tips & Tricks', excerpt: 'Are you tired of feeling overwhelmed and stressed out when planning a vacation? Do you wish you could relax and enjoy the journey...', category: 'Guides', readTime: '7 min', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600', author: 'TravAI AI', date: '2026-03-22', views: 1890 },
  { slug: 'varanasi-sacred-journey', title: 'A Sacred Journey: Pilgrims and the Magic of Varanasi', excerpt: 'Varanasi, one of the oldest cities in the world, holds a spiritual energy unlike anything else. The ghats along the Ganges tell stories of centuries...', category: 'Spiritual', readTime: '8 min', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600', author: 'Ramu G.', date: '2026-03-20', views: 3100 },
  { slug: 'top-10-budget-trips', title: 'Top 10 Budget Trips Under ₹5,000 in India', excerpt: 'Discover incredible destinations that won\'t burn a hole in your pocket. From mountain retreats to beach escapes...', category: 'Budget', readTime: '5 min', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', author: 'TravAI AI', date: '2026-03-18', views: 4520 },
  { slug: 'best-honeymoon-spots', title: 'Best Honeymoon Destinations for 2026', excerpt: 'From Kerala backwaters to Udaipur palaces — romance meets luxury in these stunning destinations...', category: 'Couples', readTime: '7 min', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600', author: 'Ramu G.', date: '2026-03-15', views: 5200 },
  { slug: 'monsoon-getaways', title: 'Monsoon Magic: 8 Rainy Season Escapes', excerpt: 'Waterfalls, misty mountains, and chai — monsoon travel done right across India...', category: 'Seasonal', readTime: '4 min', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=600', author: 'TravAI AI', date: '2026-03-12', views: 2780 },
  { slug: 'goa-food-trail', title: 'Goa Food Trail: From Fish Curry to Bebinca', excerpt: 'A complete guide to Goan cuisine — street food, restaurants, and desserts that will delight your taste buds...', category: 'Food', readTime: '6 min', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600', author: 'Ramu G.', date: '2026-03-10', views: 3450 },
  { slug: 'himalayan-treks', title: '5 Himalayan Treks for Beginners', excerpt: 'Start your trekking journey with these easy yet breathtaking trails in the mighty Himalayas...', category: 'Adventure', readTime: '5 min', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=600', author: 'TravAI AI', date: '2026-03-08', views: 1920 },
];

const CATEGORIES = ['All', 'Budget', 'Couples', 'Culture', 'Food', 'Adventure', 'Seasonal', 'Spiritual', 'Guides'];

export default function Blog() {
  const { t } = useAppStore();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');

  const filtered = useMemo(() => {
    let list = BLOGS;
    if (activeCategory !== 'All') list = list.filter(b => b.category === activeCategory);
    if (search) list = list.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.excerpt.toLowerCase().includes(search.toLowerCase()));
    if (sortBy === 'popular') list = [...list].sort((a, b) => b.views - a.views);
    else list = [...list].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return list;
  }, [search, activeCategory, sortBy]);

  const topBlogs = [...BLOGS].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-b from-vercel-violet/10 to-transparent py-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground">{t('blog.title')}</h1>
          <p className="text-muted-foreground text-lg">AI-curated content to inspire your next journey across India</p>
          <div className="relative max-w-lg mx-auto mt-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('blog.search')} className="w-full pl-12 pr-4 py-3 bg-card border border-border text-foreground placeholder-muted-foreground rounded-full outline-none focus:ring-2 focus:ring-vercel-violet" />
          </div>
        </div>
      </section>

      {/* Filters Bar */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-vercel-violet text-white border-vercel-violet' : 'border-border bg-card text-foreground hover:bg-vercel-violet/10 hover:border-vercel-violet/40'}`}>{cat}</button>
          ))}
        </div>
        <button onClick={() => setSortBy(sortBy === 'latest' ? 'popular' : 'latest')} className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card text-foreground text-sm font-medium hover:border-vercel-violet/40 transition-colors">
          <ArrowUpDown className="w-4 h-4" /> {sortBy === 'latest' ? 'Latest' : 'Popular'}
        </button>
      </div>

      {/* Main Content: Blog Cards + Sidebar */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-8 flex-1">
        {/* Blog Grid — Left */}
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-4">{filtered.length} articles found</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map(blog => (
              <article key={blog.slug} className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-vercel-violet/40 hover:shadow-lg transition-all cursor-pointer">
                <div className="h-52 overflow-hidden relative">
                  <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full bg-vercel-violet text-white">{blog.category}</span>
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {blog.date}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {blog.views.toLocaleString()}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground line-clamp-2 group-hover:text-vercel-violet transition-colors">{blog.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">{blog.excerpt}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-vercel-violet/20 flex items-center justify-center text-vercel-violet text-xs font-bold">{blog.author[0]}</div>
                      <span className="text-xs text-muted-foreground">{blog.author}</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="w-3 h-3" /> {blog.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sidebar — Right (Top Blogs) */}
        <aside className="hidden lg:block w-80 shrink-0">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl bg-card border border-border p-5">
              <h3 className="font-bold text-foreground flex items-center gap-2 mb-4"><TrendingUp className="w-5 h-5 text-vercel-violet" /> Top Blogs</h3>
              <div className="space-y-4">
                {topBlogs.map((b, i) => (
                  <div key={b.slug} className="flex gap-3 cursor-pointer group">
                    <div className="w-10 h-10 rounded-full bg-vercel-violet/10 flex items-center justify-center text-vercel-violet font-bold text-sm shrink-0">{i + 1}</div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">{b.date}</p>
                      <h4 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-vercel-violet transition-colors">{b.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-1">{b.excerpt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="rounded-2xl bg-gradient-to-br from-vercel-violet/10 to-neon-cyan/5 border border-vercel-violet/20 p-5 text-center space-y-3">
              <h3 className="font-bold text-foreground">📬 Travel Newsletter</h3>
              <p className="text-xs text-muted-foreground">Get weekly travel stories & AI tips in your inbox</p>
              <input placeholder="Email address" className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder-muted-foreground outline-none focus:ring-2 focus:ring-vercel-violet" />
              <button className="w-full bg-vercel-violet text-white text-sm font-bold py-2 rounded-lg hover:opacity-90 transition-opacity">Subscribe</button>
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

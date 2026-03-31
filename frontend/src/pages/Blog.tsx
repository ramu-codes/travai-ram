import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Search, Calendar, User, ArrowRight, Eye, Star } from 'lucide-react';
import { fetchApi } from '../lib/api';
import Footer from '../components/layout/Footer';

// ─── Design Tokens ──────────────────────────────────────────────────────────
const GOLD = "#C9A96E";
const DARK_BG = "#080C18";
const LIGHT_BG = "#F7F4EF";

const display = (size = "1rem", italic = false, weight = 700) => ({
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontSize: size,
  fontStyle: italic ? "italic" : "normal",
  fontWeight: weight,
  letterSpacing: "-0.01em",
});

const body = (size = "0.9rem", color = "#0E1320") => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: size,
  color,
});

const CATEGORIES = ['All', 'Budget', 'Culture', 'Food', 'Adventure', 'Guides'];

export default function Blog() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const loadBlogs = async () => {
      setLoading(true);
      try {
        let url = `/blogs?`;
        if (search) url += `search=${search}&`;
        if (category && category !== "All") url += `category=${category}&`;
        const data = await fetchApi(url);
        setBlogs(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, [search, category]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .blog-card:hover .b-img { transform: scale(1.05); }
        .b-img { transition: transform 0.7s ease; }
        .blog-card:hover h3 { color: #C9A96E; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .cat-btn:hover { background: #C9A96E !important; color: #080C18 !important; }
      `}</style>

      <div style={{ background: LIGHT_BG, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        
        {/* Header */}
        <section style={{ background: DARK_BG, padding: "8rem 2.5rem 5rem", textAlign: "center", position: "relative" }}>
           <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 10 }}>
              <span style={{ ...body("0.75rem", GOLD), textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600 }}>Travel Journal</span>
              <h1 style={{ ...display("clamp(3rem, 6vw, 4.5rem)", false, 700), color: "#fff", marginTop: "1rem", lineHeight: 1.1 }}>
                Stories from <span style={{ fontStyle: "italic", color: GOLD }}>The World</span>
              </h1>
              
              <div style={{ marginTop: "3rem", display: "flex", background: "rgba(255,255,255,0.08)", padding: "8px", borderRadius: "100px", border: "1px solid rgba(255,255,255,0.15)" }}>
                 <div style={{ padding: "0 15px", display: "flex", alignItems: "center" }}>
                    <Search size={18} color={GOLD} />
                 </div>
                 <input 
                    type="text" 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search destinations, guides..."
                    style={{ background: "transparent", border: "none", outline: "none", color: "#fff", flex: 1, ...body("0.95rem", "#fff") }}
                 />
              </div>
           </div>
        </section>

        {/* Categories */}
        <div style={{ padding: "2rem 2.5rem", background: "#fff", borderBottom: "1px solid #E8E4DD" }}>
           <div className="no-scrollbar" style={{ display: "flex", gap: "1rem", overflowX: "auto", maxWidth: "1280px", margin: "0 auto" }}>
              {CATEGORIES.map(c => (
                 <button 
                   key={c}
                   onClick={() => setCategory(c)}
                   className="cat-btn"
                   style={{ 
                     padding: "8px 20px", 
                     borderRadius: "100px", 
                     border: c === category ? `1px solid ${GOLD}` : "1px solid #E8E4DD",
                     background: c === category ? GOLD : "transparent",
                     color: c === category ? DARK_BG : "#6B6860",
                     cursor: "pointer",
                     transition: "all 0.3s ease",
                     ...body("0.85rem", c === category ? DARK_BG : "#6B6860"),
                     fontWeight: 500,
                     whiteSpace: "nowrap"
                   }}
                 >
                   {c}
                 </button>
              ))}
           </div>
        </div>

        {/* Blog Grid */}
        <section style={{ flex: 1, padding: "5rem 2.5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
           {loading ? (
             <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <span style={{ ...display("1.5rem"), color: GOLD }}>Loading stories...</span>
             </div>
           ) : blogs.length === 0 ? (
             <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <span style={{ ...display("1.5rem"), color: DARK_BG }}>No tales found for this search.</span>
             </div>
           ) : (
             <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2.5rem" }}>
                {blogs.map(blog => (
                   <Link key={blog._id} to={`/blog/${blog.slug}`} className="blog-card" style={{ textDecoration: "none", display: "block" }}>
                      <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", aspectRatio: "16/10", marginBottom: "1.25rem" }}>
                         <img src={blog.img} alt={blog.title} className="b-img" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                         <div style={{ position: "absolute", top: "1rem", left: "1rem", background: "rgba(8,12,24,0.7)", backdropFilter: "blur(10px)", padding: "6px 14px", borderRadius: "100px", ...body("0.7rem", "#fff"), fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                            {blog.category}
                         </div>
                      </div>
                      <div style={{ display: "flex", gap: "1rem", marginBottom: "0.75rem" }}>
                         <span style={{ display: "flex", alignItems: "center", gap: "6px", ...body("0.8rem", "#888") }}><Calendar size={14}/> {new Date(blog.createdAt).toLocaleDateString()}</span>
                         <span style={{ display: "flex", alignItems: "center", gap: "6px", ...body("0.8rem", "#888") }}><Eye size={14}/> {blog.views} views</span>
                      </div>
                      <h3 style={{ ...display("1.4rem", false, 700), color: DARK_BG, lineHeight: 1.25, transition: "color 0.3s ease", marginBottom: "0.75rem" }}>{blog.title}</h3>
                      <p style={{ ...body("0.9rem", "#6B6860"), lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{blog.excerpt}</p>
                   </Link>
                ))}
             </div>
           )}
        </section>
        
        <Footer />
      </div>
    </>
  );
}

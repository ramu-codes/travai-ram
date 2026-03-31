import { useEffect, useState, useRef, useMemo } from "react";
import { Link } from "react-router";
import {
  Sparkles,
  MapPin,
  TrendingUp,
  BookOpen,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { fetchApi } from "../lib/api";
import Footer from "../components/layout/Footer";

// ─── Design tokens ────────────────────────────────────────────────────────────
// Dark:  #080C18  Surface: #0E1320  Accent: #C9A96E (warm gold)
// Light: #F7F4EF  Card:    #FFFFFF  Text:   #0E1320
// Font:  Cormorant Garamond (display) + DM Sans (body)
// ──────────────────────────────────────────────────────────────────────────────

const DESTINATIONS = [
  "Kyoto in cherry blossom season",
  "Santorini at sunset",
  "Patagonia wilderness",
  "Amalfi Coast hideaway",
  "Bali rice terraces",
  "Icelandic aurora chase",
];

const CATEGORIES = [
  { name: "Beaches", emoji: "🏖️", count: 42 },
  { name: "Mountains", emoji: "🏔️", count: 56 },
  { name: "Historical", emoji: "🏛️", count: 38 },
  { name: "Food Trails", emoji: "🍜", count: 27 },
  { name: "Wildlife", emoji: "🐅", count: 23 },
  { name: "Spiritual", emoji: "🕉️", count: 45 },
];

// ─── Shared style helpers ──────────────────────────────────────────────────────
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

const label = (color = "#C9A96E") => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "0.65rem",
  fontWeight: 600,
  letterSpacing: "0.22em",
  textTransform: "uppercase" as const,
  color,
});

const goldLine = {
  display: "block",
  width: "2.5rem",
  height: "1.5px",
  background: "#C9A96E",
  marginBottom: "1rem",
};

// ─── Section wrapper ───────────────────────────────────────────────────────────
function Section({
  children,
  dark = false,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      className={className}
      style={{
        background: dark ? "#080C18" : "#F7F4EF",
        padding: "5rem 0",
        ...style,
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 2.5rem",
        }}
      >
        {children}
      </div>
    </section>
  );
}

// ─── Section header ────────────────────────────────────────────────────────────
function SectionHead({
  tag,
  title,
  dark = false,
  right,
}: {
  tag: string;
  title: string;
  dark?: boolean;
  right?: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        marginBottom: "2.5rem",
      }}
    >
      <div>
        <span style={label(dark ? "#C9A96E88" : "#C9A96E")}>{tag}</span>
        <h2
          style={{
            ...display("clamp(1.8rem, 3.5vw, 2.6rem)"),
            color: dark ? "#F7F4EF" : "#0E1320",
            lineHeight: 1,
            marginTop: "0.4rem",
          }}
        >
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}

// ─── TextLink ─────────────────────────────────────────────────────────────────
function TextLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      style={{
        ...body("0.72rem", "#C9A96E"),
        fontWeight: 600,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        display: "flex",
        alignItems: "center",
        gap: "4px",
        textDecoration: "none",
        borderBottom: "1px solid #C9A96E44",
        paddingBottom: "2px",
      }}
    >
      {children}
      <ArrowUpRight size={12} />
    </Link>
  );
}

// ─── HOME PAGE ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [places, setPlaces] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [states, setStates] = useState<any[]>([]);
  const [trending, setTrending] = useState<any[]>([]);
  const [currentSeason, setCurrentSeason] = useState("Winter");

  // Typewriter
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState("");
  const [destIndex, setDestIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const month = new Date().getMonth();
        const season = (month >= 2 && month <= 5) ? 'Summer' : (month >= 6 && month <= 9) ? 'Monsoon' : 'Winter';
        setCurrentSeason(season);

        const [c, b, s, t] = await Promise.all([
          fetchApi("/places?showOnHomepage=true"),
          fetchApi("/blogs?limit=3"),
          fetchApi("/states"),
          fetchApi(`/places?season=${season}`),
        ]);
        setPlaces(c || []);
        setBlogs(b || []);
        setStates(s || []);
        setTrending(t || []);
      } catch (err) {
        console.error("Failed to fetch homepage data", err);
      }
    };
    loadData();
  }, []);

  const dynDestinations = useMemo(() => {
    return places.length > 0 ? places.map(p => p.name) : DESTINATIONS;
  }, [places]);

  useEffect(() => {
    const current = dynDestinations[destIndex % dynDestinations.length];
    const speed = isDeleting ? 38 : 72;
    const pause = !isDeleting && charIndex === current.length ? 1800 : 0;
    const t = setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setPlaceholder(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setPlaceholder(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setDestIndex((i) => (i + 1) % dynDestinations.length);
      }
    }, pause || speed);
    return () => clearTimeout(t);
  }, [charIndex, isDeleting, destIndex, dynDestinations]);

  const STATS = [
    { value: "180+", label: "Countries" },
    { value: "2M+", label: "Itineraries" },
    { value: "4.9★", label: "Rating" },
  ];

  const BADGES = [
    "Off-grid escapes",
    "Luxury resorts",
    "Adventure treks",
    "Cultural immersion",
    "Private villas",
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        ::placeholder { color: rgba(255,255,255,0.3) !important; }
        .place-card:hover .place-img { transform: scale(1.07); }
        .place-img { transition: transform 0.8s cubic-bezier(.25,.46,.45,.94); }
        .city-card:hover .city-img { transform: scale(1.08); }
        .city-img { transition: transform 0.7s ease; }
        .state-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(14,19,32,0.1); }
        .state-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .cat-card:hover { background: #C9A96E !important; }
        .cat-card:hover .cat-name { color: #080C18 !important; }
        .cat-card { transition: background 0.25s ease; }
        .blog-card:hover .blog-img { transform: scale(1.05); }
        .blog-img { transition: transform 0.7s ease; }
        .blog-card:hover .blog-title { color: #C9A96E; }
        .blog-title { transition: color 0.2s ease; }
        .cta-btn:hover { background: #080C18 !important; color: #C9A96E !important; }
        .cta-btn { transition: background 0.3s ease, color 0.3s ease; }
      `}</style>

      <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F7F4EF" }}>

        {/* ═══════════════════════════════════════════════════════════════
            1. HERO
        ═══════════════════════════════════════════════════════════════ */}
        <section
          style={{
            position: "relative",
            width: "100%",
            height: "100vh",
            minHeight: "600px",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            background: "#080C18",
          }}
        >
          {/* Background */}
          <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=90"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 30%",
                filter: "saturate(0.55) brightness(0.35)",
              }}
              alt=""
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,12,24,0.4) 0%, rgba(8,12,24,0.05) 30%, rgba(8,12,24,0.8) 75%, rgba(8,12,24,0.98) 100%)" }} />
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(8,12,24,0.6) 100%)" }} />
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 60% at 15% 65%, rgba(201,169,110,0.06) 0%, transparent 55%)" }} />
          </div>

          {/* Giant lettermark */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1,
              overflow: "hidden",
              paddingTop: "5vw",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            <span
              style={{
                ...display("clamp(90px, 24vw, 380px)", false, 700),
                color: "rgba(255,255,255,0.045)",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              TRAVAI
            </span>
          </div>

          {/* Wordmark + Stats */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "2rem 3.5rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: "2px" }}>
              <span style={{ ...display("1.55rem", true, 700), color: "#fff" }}>Trav</span>
              <span style={{ ...display("1.55rem", false, 300), color: "rgba(255,255,255,0.45)" }}>AI</span>
            </div>
            <div style={{ display: "flex", gap: "2.5rem" }}>
              {STATS.map(({ value, label: lbl }) => (
                <div key={lbl} style={{ textAlign: "center" }}>
                  <div style={{ ...display("1rem", false, 600), color: "#fff" }}>{value}</div>
                  <div style={{ ...label("rgba(255,255,255,0.35)"), marginTop: "2px" }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "0 3.5rem 4rem",
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "flex-end" }}>

              {/* Left */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "480px" }}>
                <p style={{ ...label("rgba(255,255,255,0.38)"), fontStyle: "italic" }}>
                  AI-Powered Travel Intelligence
                </p>
                <h1
                  style={{
                    ...display("clamp(2.8rem, 6.5vw, 5rem)", true, 700),
                    color: "#fff",
                    lineHeight: 0.9,
                  }}
                >
                  Your World,
                  <br />
                  <span style={{ fontStyle: "normal", fontWeight: 400, color: "rgba(255,255,255,0.85)" }}>
                    Reimagined.
                  </span>
                </h1>
                <p style={{ ...body("0.92rem", "rgba(255,255,255,0.42)"), lineHeight: 1.8, maxWidth: "20rem", fontWeight: 300 }}>
                  Tell us where you want to go — or let AI discover it for you. Every itinerary, curated to your soul.
                </p>

                {/* Search bar */}
                <div style={{ position: "relative", maxWidth: "400px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      borderRadius: "14px",
                      backdropFilter: "blur(20px)",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ padding: "0 12px 0 16px", flexShrink: 0 }}>
                      <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                        <path d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z" fill="rgba(201,169,110,0.7)" />
                      </svg>
                    </div>
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={placeholder || "Where to next?"}
                      style={{
                        flex: 1,
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        padding: "1rem 0.5rem",
                        ...display("0.92rem", false, 400),
                        color: "#fff",
                      }}
                    />
                    <button
                      style={{
                        margin: "6px",
                        padding: "0.65rem 1.2rem",
                        background: "#C9A96E",
                        border: "none",
                        borderRadius: "10px",
                        cursor: "pointer",
                        ...body("0.72rem", "#080C18"),
                        fontWeight: 600,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        flexShrink: 0,
                      }}
                    >
                      Plan with AI
                    </button>
                  </div>
                </div>

                <button
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    ...label("rgba(255,255,255,0.28)"),
                  }}
                >
                  Explore ↓
                </button>
              </div>

              {/* Right */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "1.5rem" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                  {BADGES.map((b) => (
                    <span
                      key={b}
                      style={{
                        padding: "6px 16px",
                        borderRadius: "999px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        backdropFilter: "blur(10px)",
                        ...label("rgba(255,255,255,0.35)"),
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <h2
                  style={{
                    ...display("clamp(2.2rem, 5vw, 4.2rem)", false, 700),
                    color: "#fff",
                    textAlign: "right",
                    lineHeight: 0.88,
                    textTransform: "uppercase",
                  }}
                >
                  Not Just
                  <br />
                  <span style={{ fontStyle: "italic", fontWeight: 400, color: "#C9A96E" }}>A Trip.</span>
                </h2>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            2. AI RECOMMENDATIONS
        ═══════════════════════════════════════════════════════════════ */}
        <Section>
          <SectionHead
            tag="Curated by AI"
            title="Top Recommendations"
            right={<TextLink to="/explore">View all</TextLink>}
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
            {places.slice(0, 3).map((place) => (
              <Link
                key={place._id}
                to={place.slug ? `/explore/${place.state?.toLowerCase()}/${place.slug}` : "/explore"}
                className="place-card"
                style={{
                  display: "block",
                  position: "relative",
                  height: "420px",
                  borderRadius: "20px",
                  overflow: "hidden",
                  textDecoration: "none",
                  background: "#0E1320",
                }}
              >
                <img
                  src={place.images?.[0] || place.img}
                  className="place-img"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  alt={place.name}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,12,24,0.9) 0%, rgba(8,12,24,0.1) 55%, transparent 100%)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem" }}>
                  <span style={{ ...label("#080C18"), background: "#C9A96E", padding: "4px 10px", borderRadius: "6px", display: "inline-block", marginBottom: "0.5rem" }}>
                    Top Match
                  </span>
                  <h3 style={{ ...display("1.5rem", false, 700), color: "#fff", lineHeight: 1 }}>{place.name}</h3>
                  <p style={{ ...body("0.8rem", "rgba(255,255,255,0.5)"), marginTop: "4px", fontWeight: 300 }}>
                    From {place.cost || "₹15,000"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        {/* ═══════════════════════════════════════════════════════════════
            3. TRENDING CITIES (SEASONAL)
        ═══════════════════════════════════════════════════════════════ */}
        <Section style={{ background: "#fff", padding: "5rem 0" }}>
          <SectionHead
            tag={`Trending in ${currentSeason}`}
            title="Seasonal Escapes"
            right={<TextLink to="/explore">View all</TextLink>}
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
            {trending.slice(0, 4).map((city) => (
              <Link
                key={city._id}
                to={city.slug ? `/explore/${city.state?.toLowerCase()}/${city.slug}` : "/explore"}
                className="city-card"
                style={{
                  display: "block",
                  position: "relative",
                  height: "220px",
                  borderRadius: "16px",
                  overflow: "hidden",
                  textDecoration: "none",
                  background: "#0E1320",
                }}
              >
                <img
                  src={city.images?.[0] || city.img}
                  className="city-img"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  alt={city.name}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,12,24,0.85) 0%, transparent 55%)" }} />
                <div style={{ position: "absolute", bottom: "1rem", left: "1rem", right: "1rem" }}>
                  <p style={{ ...display("1.25rem", false, 700), color: "#fff", lineHeight: 1, marginBottom: "4px" }}>{city.name}</p>
                  <p style={{ ...label("#C9A96E"), fontSize: "0.55rem" }}>{city.state}</p>
                </div>
              </Link>
            ))}
            {trending.length === 0 && (
               <p style={{ ...body("0.9rem", "#888"), gridColumn: "span 4", textAlign: "center" }}>No seasonal escapes found.</p>
            )}
          </div>
        </Section>

        {/* ═══════════════════════════════════════════════════════════════
            4. CHOOSE YOUR VIBE
        ═══════════════════════════════════════════════════════════════ */}
        <Section dark>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span style={label("rgba(201,169,110,0.6)")}>Discover your style</span>
            <h2 style={{ ...display("clamp(1.8rem, 3.5vw, 2.6rem)"), color: "#F7F4EF", marginTop: "0.4rem", lineHeight: 1 }}>
              Choose Your Vibe
            </h2>
            <span style={{ display: "block", width: "2.5rem", height: "1.5px", background: "#C9A96E", margin: "1rem auto 0" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "0.75rem" }}>
            {CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                className="cat-card"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "16px",
                  padding: "1.5rem 1rem",
                  textAlign: "center",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.75rem" }}>{cat.emoji}</span>
                <p className="cat-name" style={{ ...label("#F7F4EF"), fontWeight: 500 }}>{cat.name}</p>
                <p style={{ ...body("0.72rem", "rgba(255,255,255,0.28)"), marginTop: "4px", fontWeight: 300 }}>
                  {cat.count} places
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* ═══════════════════════════════════════════════════════════════
            5. EXPLORE STATES
        ═══════════════════════════════════════════════════════════════ */}
        <Section>
          <SectionHead tag="Across India" title="Explore States" />
          <div
            className="no-scrollbar"
            style={{ display: "flex", gap: "1rem", overflowX: "auto", paddingBottom: "0.5rem" }}
          >
            {states.map((s) => (
              <Link
                key={s._id}
                to={`/explore/${s.slug}`}
                className="state-card"
                style={{
                  minWidth: "220px",
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "1.5rem",
                  border: "1px solid #E8E4DD",
                  textDecoration: "none",
                  display: "block",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "#C9A96E18",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                    ...display("1rem", false, 700),
                    color: "#C9A96E",
                  }}
                >
                  {s.name.charAt(0)}
                </div>
                <h3 style={{ ...display("1.25rem", false, 700), color: "#0E1320", lineHeight: 1 }}>{s.name}</h3>
                <p style={{ ...label("#C9A96E"), marginTop: "6px" }}>{s.places || 0} Places</p>
              </Link>
            ))}
          </div>
        </Section>

        {/* ═══════════════════════════════════════════════════════════════
            6. TRAVEL STORIES
        ═══════════════════════════════════════════════════════════════ */}
        <Section style={{ background: "#fff" }}>
          <SectionHead
            tag="From the field"
            title="Travel Stories"
            right={<TextLink to="/blog">Read all</TextLink>}
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
            {blogs.map((b) => (
              <Link
                key={b._id}
                to={`/blog/${b.slug}`}
                className="blog-card"
                style={{ display: "block", textDecoration: "none" }}
              >
                <div style={{ borderRadius: "16px", overflow: "hidden", aspectRatio: "16/10", marginBottom: "1rem" }}>
                  <img
                    src={b.img}
                    className="blog-img"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    alt={b.title}
                  />
                </div>
                <p style={{ ...label("#C9A96E"), marginBottom: "6px" }}>Travel Story</p>
                <h3 className="blog-title" style={{ ...display("1.1rem", false, 700), color: "#0E1320", lineHeight: 1.2 }}>
                  {b.title}
                </h3>
                <p style={{ ...body("0.82rem", "#6B6860"), marginTop: "8px", lineHeight: 1.7, fontWeight: 300 }}>
                  {b.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </Section>

        {/* ═══════════════════════════════════════════════════════════════
            7. FINAL CTA
        ═══════════════════════════════════════════════════════════════ */}
        <Section dark style={{ padding: "7rem 0" }}>
          <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto" }}>
            <span style={label("rgba(201,169,110,0.55)")}>Your next chapter awaits</span>
            <h2
              style={{
                ...display("clamp(3rem, 7vw, 5.5rem)", true, 700),
                color: "#F7F4EF",
                lineHeight: 0.92,
                margin: "0.6rem 0 1.5rem",
              }}
            >
              Start Your <br />
              <span style={{ fontStyle: "normal", color: "#C9A96E" }}>Next Story.</span>
            </h2>
            <p style={{ ...body("0.95rem", "rgba(247,244,239,0.45)"), lineHeight: 1.8, fontWeight: 300, maxWidth: "380px", margin: "0 auto 2.5rem" }}>
              Ditch the spreadsheet. Let AI build your perfect itinerary in seconds.
            </p>
            <Link
              to="/assistant"
              className="cta-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#C9A96E",
                color: "#080C18",
                padding: "1rem 2.5rem",
                borderRadius: "12px",
                textDecoration: "none",
                ...body("0.8rem", "#080C18"),
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Plan with AI
              <ArrowRight size={15} />
            </Link>
          </div>
        </Section>

        <Footer />
      </div>
    </>
  );
}
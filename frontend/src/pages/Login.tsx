// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router';
// import { Navigation, Eye, EyeOff } from 'lucide-react';
// import { useAppStore } from '../store/useAppStore';
// import { fetchApi } from '../lib/api';

// export default function Login() {
//   const navigate = useNavigate();
//   const { login } = useAppStore();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPwd, setShowPwd] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     if (!email || !password) { setError('Please fill all fields'); return; }

//     setLoading(true);
//     try {
//       const data = await fetchApi('/auth/login', {
//         method: 'POST',
//         body: JSON.stringify({ email, password }),
//       });
//       login(data.user, data.token);
//       navigate('/');
//     } catch (err: any) {
//       setError(err.message || 'Login failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-[calc(100vh-64px)] w-full bg-background">

//       {/* 🔥 LEFT SIDE — CINEMATIC HERO */}
//       <div className="hidden lg:flex w-1/2 relative overflow-hidden">
//         <img
//           src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
//           className="absolute w-full h-full object-cover scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/60 to-black/30" />

//         <div className="relative z-10 flex flex-col justify-center px-16 text-white space-y-6">
//           <div className="inline-flex p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 w-fit">
//             <Navigation className="w-12 h-12 text-vercel-violet" />
//           </div>

//           <h1 className="text-5xl font-black leading-tight">
//             Welcome Back
//           </h1>

//           <p className="text-white/70 max-w-md">
//             Your intelligent travel companion awaits. Plan smarter, travel better.
//           </p>

//           {/* Stats */}
//           <div className="flex gap-10 pt-4">
//             <div>
//               <p className="text-2xl font-bold">523</p>
//               <p className="text-xs text-white/60">Destinations</p>
//             </div>
//             <div>
//               <p className="text-2xl font-bold">1.24L+</p>
//               <p className="text-xs text-white/60">Travellers</p>
//             </div>
//             <div>
//               <p className="text-2xl font-bold">4.8★</p>
//               <p className="text-xs text-white/60">Rating</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 🔥 RIGHT SIDE — GLASS FORM */}
//       <div className="flex w-full lg:w-1/2 items-center justify-center px-6">

//         <div className="max-w-md w-full">

//           {/* Glass Card */}
//           <div className="p-8 rounded-3xl bg-card/70 backdrop-blur-2xl border border-border shadow-[0_20px_60px_rgba(0,0,0,0.15)]">

//             {/* Heading */}
//             <div className="text-center mb-8">
//               <h2 className="text-3xl font-black text-foreground">
//                 Sign in to TravAI
//               </h2>
//               <p className="mt-2 text-sm text-muted-foreground">
//                 Or{' '}
//                 <Link to="/signup" className="text-vercel-violet font-bold hover:underline">
//                   create a new account
//                 </Link>
//               </p>
//             </div>

//             {/* Error */}
//             {error && (
//               <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-sm px-4 py-3 rounded-xl mb-5">
//                 {error}
//               </div>
//             )}

//             {/* Form */}
//             <form onSubmit={handleLogin} className="space-y-5">

//               {/* Email */}
//               <div>
//                 <label className="block text-sm font-bold mb-2">Email</label>
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={e => setEmail(e.target.value)}
//                   placeholder="you@example.com"
//                   className="w-full bg-background/70 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet transition-all"
//                 />
//               </div>

//               {/* Password */}
//               <div>
//                 <div className="flex justify-between mb-2">
//                   <label className="text-sm font-bold">Password</label>
//                   <span className="text-sm text-vercel-violet hover:underline cursor-pointer">
//                     Forgot?
//                   </span>
//                 </div>

//                 <div className="relative">
//                   <input
//                     type={showPwd ? 'text' : 'password'}
//                     value={password}
//                     onChange={e => setPassword(e.target.value)}
//                     placeholder="••••••••"
//                     className="w-full bg-background/70 border border-border rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-vercel-violet transition-all"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPwd(!showPwd)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                   >
//                     {showPwd ? <EyeOff /> : <Eye />}
//                   </button>
//                 </div>
//               </div>

//               {/* Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-3 rounded-xl bg-gradient-to-r from-vercel-violet to-vercel-violet text-white font-bold hover:opacity-90 transition-all active:scale-[0.98]"
//               >
//                 {loading ? 'Signing in...' : 'Sign In'}
//               </button>

//               {/* Divider */}
//               <div className="relative my-6">
//                 <div className="absolute inset-0 flex items-center">
//                   <div className="w-full border-t border-border" />
//                 </div>
//                 <div className="relative text-center text-sm">
//                   <span className="px-3 bg-card text-muted-foreground">
//                     Or continue with
//                   </span>
//                 </div>
//               </div>

//               {/* Google */}
//               <button
//                 type="button"
//                 className="w-full flex items-center justify-center gap-2 bg-background border border-border rounded-xl py-3 hover:bg-secondary transition-all"
//               >
//                 Google Sign-in
//               </button>

//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Navigation, Eye, EyeOff, Globe, ArrowRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { fetchApi } from '../lib/api';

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

const body = (size = "0.875rem", color = "#0E1320") => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: size,
  color,
});

const label = (color = GOLD) => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "0.65rem",
  fontWeight: 600,
  letterSpacing: "0.22em",
  textTransform: "uppercase" as const,
  color,
});

export default function Login() {
  const navigate = useNavigate();
  const { login, theme } = useAppStore();
  const dark = theme === 'dark';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill all fields'); return; }

    setLoading(true);
    try {
      const data = await fetchApi('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      login(data.user, data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      width: '100%',
      background: dark ? DARK_BG : LIGHT_BG,
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        .input-focus:focus { border-color: ${GOLD} !important; }
        .btn-hover:hover { opacity: 0.9; transform: translateY(-1px); }
        .btn-hover:active { transform: translateY(0); }
      `}</style>

      {/* ─── LEFT SIDE: CINEMATIC HERO ─── */}
      <div style={{
        display: 'none',
        width: '50%',
        position: 'relative',
        overflow: 'hidden'
      }} className="lg:flex">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80"
          style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }}
          alt="Travel Hero"
        />
        {/* Overlays */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom right, rgba(8,12,24,0.95), rgba(8,12,24,0.4))'
        }} />

        <div style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 5rem',
          color: '#fff'
        }}>
          <div style={{
            padding: '1rem',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            width: 'fit-content',
            marginBottom: '2rem'
          }}>
            <Globe size={40} color={GOLD} strokeWidth={1} />
          </div>

          <span style={label("rgba(201,169,110,0.6)")}>Return to Excellence</span>
          <h1 style={{ ...display("clamp(3rem, 5vw, 4.5rem)", true, 700), lineHeight: 0.9, marginTop: '0.5rem' }}>
            Welcome <br />
            <span style={{ fontStyle: 'normal', fontWeight: 400, color: 'rgba(255,255,255,0.8)' }}>Back.</span>
          </h1>

          <p style={{ ...body("1rem", "rgba(255,255,255,0.4)"), maxWidth: '320px', lineHeight: 1.8, marginTop: '1.5rem' }}>
            Your curated world of intelligence and discovery is just a few keystrokes away.
          </p>

          <div style={{ display: 'flex', gap: '3rem', marginTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
            <div>
              <p style={{ ...display("1.5rem", false, 600) }}>180+</p>
              <p style={label("rgba(255,255,255,0.3)")}>Regions</p>
            </div>
            <div>
              <p style={{ ...display("1.5rem", false, 600) }}>2M+</p>
              <p style={label("rgba(255,255,255,0.3)")}>Journeys</p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── RIGHT SIDE: FORM ─── */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 2rem'
      }}>
        <div style={{ maxWidth: '420px', width: '100%' }}>
          <div style={{
            padding: '3rem',
            borderRadius: '28px',
            background: dark ? '#0E1320' : '#fff',
            border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : '#E8E4DD'}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.05)'
          }}>

            {/* Heading */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ ...display("2rem", false, 700), color: dark ? '#fff' : '#0E1320' }}>
                Sign in to TravAI
              </h2>
              <p style={{ ...body("0.85rem", "#6B6860"), marginTop: '0.5rem' }}>
                New here?{' '}
                <Link to="/signup" style={{ color: GOLD, fontWeight: 600, textDecoration: 'none' }}>
                  Create an account
                </Link>
              </p>
            </div>

            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
                color: '#EF4444',
                padding: '0.8rem',
                borderRadius: '12px',
                fontSize: '0.8rem',
                marginBottom: '1.5rem',
                textAlign: 'center'
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Email */}
              <div>
                <label style={{ ...label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860'), display: 'block', marginBottom: '0.6rem' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-focus"
                  style={{
                    width: '100%',
                    background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                    border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                    padding: '1rem',
                    borderRadius: '14px',
                    outline: 'none',
                    ...body("0.9rem", dark ? '#fff' : '#0E1320'),
                    transition: 'all 0.2s ease'
                  }}
                />
              </div>

              {/* Password */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <label style={label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860')}>Password</label>
                  <span style={{ fontSize: '0.75rem', color: GOLD, cursor: 'pointer' }}>Forgot?</span>
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPwd ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-focus"
                    style={{
                      width: '100%',
                      background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                      border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                      padding: '1rem',
                      paddingRight: '3rem',
                      borderRadius: '14px',
                      outline: 'none',
                      ...body("0.9rem", dark ? '#fff' : '#0E1320'),
                      transition: 'all 0.2s ease'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#6B6860' }}
                  >
                    {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-hover"
                style={{
                  width: '100%',
                  padding: '1.1rem',
                  borderRadius: '14px',
                  background: GOLD,
                  color: DARK_BG,
                  border: 'none',
                  cursor: 'pointer',
                  ...body("0.8rem", DARK_BG),
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  marginTop: '0.5rem',
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? 'Authenticating...' : (
                  <>
                    Sign In <ArrowRight size={16} />
                  </>
                )}
              </button>

              <div style={{ textAlign: 'center', margin: '1rem 0', position: 'relative' }}>
                <div style={{ height: '1px', background: dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD', position: 'absolute', top: '50%', left: 0, right: 0 }} />
                <span style={{ position: 'relative', background: dark ? '#0E1320' : '#fff', padding: '0 1rem', ...label("#6B6860") }}>
                  Or
                </span>
              </div>

              <button
                type="button"
                style={{
                  width: '100%',
                  padding: '1rem',
                  borderRadius: '14px',
                  background: 'transparent',
                  border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                  color: dark ? '#fff' : '#0E1320',
                  ...body("0.85rem"),
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width="18" alt="G" />
                Continue with Google
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router';
// import { Navigation, Eye, EyeOff } from 'lucide-react';
// import { useAppStore } from '../store/useAppStore';
// import { fetchApi } from '../lib/api';

// export default function Signup() {
//   const navigate = useNavigate();
//   const { login } = useAppStore();
//   const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
//   const [showPwd, setShowPwd] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
//   const strengthLabels = ['', 'Weak', 'Medium', 'Strong'];
//   const strengthColors = ['', 'bg-red-500', 'bg-yellow-500', 'bg-green-500'];

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     if (!form.name || !form.email || !form.password) { setError('Please fill all required fields'); return; }
//     if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }

//     setLoading(true);
//     try {
//       const data = await fetchApi('/auth/register', {
//         method: 'POST',
//         body: JSON.stringify({
//           name: form.name,
//           email: form.email,
//           mobile: form.phone,
//           password: form.password
//         }),
//       });
//       login(data.user, data.token);
//       navigate('/');
//     } catch (err: any) {
//       setError(err.message || 'Registration failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const update = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));

//   return (
//     <div className="flex min-h-[calc(100vh-64px)] w-full bg-background">

//       {/* 🔥 LEFT — CINEMATIC HERO */}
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
//             Start Your Journey
//           </h1>

//           <p className="text-white/70 max-w-md">
//             Join TravAI and unlock smart travel planning, rewards, and AI-powered experiences.
//           </p>

//           <div className="flex gap-4 pt-4 flex-wrap">
//             {['🎯 AI Planning', '🪙 Earn Coins', '🗺️ 523 Destinations'].map(f => (
//               <span key={f} className="text-sm bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
//                 {f}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* 🔥 RIGHT — GLASS FORM */}
//       <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-10">

//         <div className="max-w-md w-full">

//           <div className="p-8 rounded-3xl bg-card/70 backdrop-blur-2xl border border-border shadow-[0_20px_60px_rgba(0,0,0,0.15)]">

//             {/* Heading */}
//             <div className="text-center mb-8">
//               <h2 className="text-3xl font-black text-foreground">
//                 Create Account
//               </h2>
//               <p className="mt-2 text-sm text-muted-foreground">
//                 Already have an account?{' '}
//                 <Link to="/login" className="text-vercel-violet font-bold hover:underline">
//                   Sign in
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
//             <form onSubmit={handleSignup} className="space-y-5">

//               {/* Name */}
//               <div>
//                 <label className="text-sm font-bold mb-2 block">Full Name</label>
//                 <input
//                   value={form.name}
//                   onChange={e => update('name', e.target.value)}
//                   className="w-full bg-background/70 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet transition-all"
//                   placeholder="John Doe"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="text-sm font-bold mb-2 block">Email</label>
//                 <input
//                   value={form.email}
//                   onChange={e => update('email', e.target.value)}
//                   className="w-full bg-background/70 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet transition-all"
//                   placeholder="you@example.com"
//                 />
//               </div>

//               {/* Phone */}
//               <div>
//                 <label className="text-sm font-bold mb-2 block">Mobile</label>
//                 <div className="flex gap-2">
//                   <select className="bg-background border border-border rounded-xl px-3">
//                     <option>+91</option>
//                   </select>
//                   <input
//                     value={form.phone}
//                     onChange={e => update('phone', e.target.value)}
//                     className="flex-1 bg-background border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vercel-violet"
//                     placeholder="9876543210"
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div>
//                 <label className="text-sm font-bold mb-2 block">Password</label>

//                 <div className="relative">
//                   <input
//                     type={showPwd ? 'text' : 'password'}
//                     value={form.password}
//                     onChange={e => update('password', e.target.value)}
//                     className="w-full bg-background border border-border rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-vercel-violet"
//                     placeholder="Min 6 characters"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPwd(!showPwd)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
//                   >
//                     {showPwd ? <EyeOff /> : <Eye />}
//                   </button>
//                 </div>

//                 {/* Strength */}
//                 {form.password.length > 0 && (
//                   <>
//                     <div className="flex gap-1 mt-2">
//                       {[1, 2, 3].map(i => (
//                         <div
//                           key={i}
//                           className={`h-1 flex-1 rounded-full ${i <= strength ? strengthColors[strength] : 'bg-secondary'
//                             }`}
//                         />
//                       ))}
//                     </div>
//                     <p className="text-xs text-muted-foreground text-right mt-1">
//                       {strengthLabels[strength]}
//                     </p>
//                   </>
//                 )}
//               </div>

//               {/* Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-3 rounded-xl bg-gradient-to-r from-vercel-violet to-vercel-violet text-white font-bold hover:opacity-90 transition-all active:scale-[0.98]"
//               >
//                 {loading ? 'Creating Account...' : 'Create Account'}
//               </button>

//               {/* Divider */}
//               <div className="relative my-6">
//                 <div className="absolute inset-0 flex items-center">
//                   <div className="w-full border-t border-border" />
//                 </div>
//                 <div className="relative text-center text-sm">
//                   <span className="px-3 bg-card text-muted-foreground">Or</span>
//                 </div>
//               </div>

//               {/* Google */}
//               <button
//                 type="button"
//                 className="w-full flex items-center justify-center gap-2 bg-background border border-border rounded-xl py-3 hover:bg-secondary transition-all"
//               >
//                 Sign up with Google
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
import { Navigation, Eye, EyeOff, Globe, Sparkles, ArrowRight } from 'lucide-react';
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

export default function Signup() {
  const navigate = useNavigate();
  const { login, theme } = useAppStore();
  const dark = theme === 'dark';

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
  const strengthLabels = ['', 'Weak', 'Adept', 'Master'];
  const strengthColors = ['', '#EF4444', '#EAB308', GOLD];

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) { setError('Please fill all required fields'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }

    setLoading(true);
    try {
      const data = await fetchApi('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          mobile: form.phone,
          password: form.password
        }),
      });
      login(data.user, data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const update = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));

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
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ─── LEFT SIDE: CINEMATIC HERO ─── */}
      <div style={{
        display: 'none',
        width: '50%',
        position: 'relative',
        overflow: 'hidden'
      }} className="lg:flex">
        <img
          src="https://images.unsplash.com/photo-1499591934245-40b55745b905?auto=format&fit=crop&w=1200&q=80"
          style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.1)' }}
          alt="Luxury Travel"
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom right, rgba(8,12,24,0.9), rgba(8,12,24,0.3))'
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
            <Sparkles size={40} color={GOLD} strokeWidth={1} />
          </div>

          <span style={label("rgba(201,169,110,0.6)")}>The Journey Begins Here</span>
          <h1 style={{ ...display("clamp(3rem, 5vw, 4.2rem)", true, 700), lineHeight: 0.9, marginTop: '0.5rem' }}>
            Start Your <br />
            <span style={{ fontStyle: 'normal', fontWeight: 400, color: 'rgba(255,255,255,0.85)' }}>New Story.</span>
          </h1>

          <p style={{ ...body("1rem", "rgba(255,255,255,0.45)"), maxWidth: '350px', lineHeight: 1.8, marginTop: '1.5rem' }}>
            Join a community of discerning travelers. Experience AI-curated itineraries designed for your soul.
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
            {['🎯 Smart Planning', '🪙 Exclusive Rewards', '🏛️ Heritage Access'].map(f => (
              <span key={f} style={{
                ...label(GOLD),
                fontSize: '0.55rem',
                background: 'rgba(201,169,110,0.1)',
                padding: '8px 16px',
                borderRadius: '100px',
                border: '1px solid rgba(201,169,110,0.2)'
              }}>
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── RIGHT SIDE: FORM ─── */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <div style={{ maxWidth: '460px', width: '100%' }}>
          <div style={{
            padding: '2.5rem 3rem',
            borderRadius: '32px',
            background: dark ? '#0E1320' : '#fff',
            border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : '#E8E4DD'}`,
            boxShadow: '0 30px 60px rgba(0,0,0,0.05)'
          }}>

            {/* Heading */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{ ...display("2.2rem", false, 700), color: dark ? '#fff' : '#0E1320' }}>
                Create Account
              </h2>
              <p style={{ ...body("0.85rem", "#6B6860"), marginTop: '0.4rem' }}>
                Already a member?{' '}
                <Link to="/login" style={{ color: GOLD, fontWeight: 600, textDecoration: 'none' }}>
                  Sign in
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
                fontSize: '0.75rem',
                marginBottom: '1.5rem',
                textAlign: 'center'
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
                {/* Name */}
                <div>
                  <label style={label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860')}>Full Name</label>
                  <input
                    value={form.name}
                    onChange={e => update('name', e.target.value)}
                    placeholder="John Doe"
                    className="input-focus"
                    style={{
                      width: '100%',
                      background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                      border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                      padding: '0.9rem 1rem',
                      borderRadius: '14px',
                      outline: 'none',
                      ...body("0.9rem", dark ? '#fff' : '#0E1320'),
                      marginTop: '0.4rem'
                    }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label style={label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860')}>Email</label>
                  <input
                    value={form.email}
                    onChange={e => update('email', e.target.value)}
                    placeholder="you@example.com"
                    className="input-focus"
                    style={{
                      width: '100%',
                      background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                      border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                      padding: '0.9rem 1rem',
                      borderRadius: '14px',
                      outline: 'none',
                      ...body("0.9rem", dark ? '#fff' : '#0E1320'),
                      marginTop: '0.4rem'
                    }}
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label style={label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860')}>Mobile</label>
                <div style={{ display: 'flex', gap: '10px', marginTop: '0.4rem' }}>
                  <select style={{
                    background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                    border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                    borderRadius: '14px',
                    padding: '0 10px',
                    ...body('0.85rem', dark ? '#fff' : '#0E1320'),
                    outline: 'none'
                  }}>
                    <option>+91</option>
                  </select>
                  <input
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                    placeholder="9876543210"
                    className="input-focus"
                    style={{
                      flex: 1,
                      background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                      border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                      padding: '0.9rem 1rem',
                      borderRadius: '14px',
                      outline: 'none',
                      ...body("0.9rem", dark ? '#fff' : '#0E1320')
                    }}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label style={label(dark ? 'rgba(255,255,255,0.4)' : '#6B6860')}>Password</label>
                <div style={{ position: 'relative', marginTop: '0.4rem' }}>
                  <input
                    type={showPwd ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => update('password', e.target.value)}
                    placeholder="Min 6 characters"
                    className="input-focus"
                    style={{
                      width: '100%',
                      background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                      border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD'}`,
                      padding: '0.9rem 1rem',
                      paddingRight: '3rem',
                      borderRadius: '14px',
                      outline: 'none',
                      ...body("0.9rem", dark ? '#fff' : '#0E1320')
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

                {/* Strength Meter */}
                {form.password.length > 0 && (
                  <div style={{ marginTop: '0.8rem' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {[1, 2, 3].map(i => (
                        <div key={i} style={{
                          height: '2px',
                          flex: 1,
                          borderRadius: '10px',
                          background: i <= strength ? strengthColors[strength] : (dark ? 'rgba(255,255,255,0.05)' : '#E8E4DD'),
                          transition: 'all 0.3s ease'
                        }} />
                      ))}
                    </div>
                    <p style={{ ...label(strengthColors[strength]), fontSize: '0.5rem', textAlign: 'right', marginTop: '4px', letterSpacing: '0.1em' }}>
                      {strengthLabels[strength]}
                    </p>
                  </div>
                )}
              </div>

              {/* Submit Button */}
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
                  marginTop: '1rem',
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? 'Processing...' : (
                  <>
                    Create Account <ArrowRight size={16} />
                  </>
                )}
              </button>

              <div style={{ textAlign: 'center', margin: '0.5rem 0', position: 'relative' }}>
                <div style={{ height: '1px', background: dark ? 'rgba(255,255,255,0.1)' : '#E8E4DD', position: 'absolute', top: '50%', left: 0, right: 0 }} />
                <span style={{ position: 'relative', background: dark ? '#0E1320' : '#fff', padding: '0 1rem', ...label("#6B6860") }}>Or</span>
              </div>

              {/* Google Button */}
              <button
                type="button"
                style={{
                  width: '100%',
                  padding: '0.9rem',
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
                Sign up with Google
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
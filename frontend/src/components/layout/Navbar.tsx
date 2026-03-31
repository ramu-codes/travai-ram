import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  Search, Globe, Moon, Sun, MoreVertical, Navigation,
  Menu, X, ChevronDown, User, MapPin, Heart, LayoutDashboard,
  LogOut, Settings, HelpCircle, Gift, Coins, Crown,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { Lang } from '../../store/useAppStore';

// ─── Design tokens (matches Home.tsx) ─────────────────────────────────────────
const DARK_BG = '#080C18';
const DARK_SURF = '#0E1320';
const DARK_BORD = 'rgba(255,255,255,0.08)';
const GOLD = '#C9A96E';
const GOLD_DIM = 'rgba(201,169,110,0.15)';
const LIGHT_BG = '#F7F4EF';
const LIGHT_BORD = '#E8E4DD';

const display = (size = '1rem', italic = false, weight = 700) => ({
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontSize: size,
  fontStyle: italic ? 'italic' : 'normal',
  fontWeight: weight,
  letterSpacing: '-0.01em',
} as React.CSSProperties);

const body = (size = '0.875rem', color = '#0E1320') => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: size,
  color,
} as React.CSSProperties);

const lbl = (color = GOLD) => ({
  fontFamily: "'DM Sans', sans-serif",
  fontSize: '0.65rem',
  fontWeight: 600,
  letterSpacing: '0.2em',
  textTransform: 'uppercase' as const,
  color,
});

// ─── Dropdown shell ────────────────────────────────────────────────────────────
function DropMenu({
  children,
  dark,
}: {
  children: React.ReactNode;
  dark: boolean;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        right: 0,
        top: 'calc(100% + 10px)',
        minWidth: '200px',
        background: dark ? DARK_SURF : '#fff',
        border: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
        borderRadius: '14px',
        boxShadow: dark
          ? '0 16px 40px rgba(0,0,0,0.5)'
          : '0 8px 32px rgba(14,19,32,0.12)',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      {children}
    </div>
  );
}

function DropItem({
  icon,
  label,
  onClick,
  danger = false,
  gold = false,
  dark,
}: {
  icon?: React.ReactNode;
  label: string;
  onClick?: () => void;
  danger?: boolean;
  gold?: boolean;
  dark: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const color = danger ? '#EF4444' : gold ? GOLD : dark ? 'rgba(247,244,239,0.75)' : '#3a3530';
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 16px',
        background: hovered
          ? danger
            ? 'rgba(239,68,68,0.06)'
            : dark
              ? 'rgba(255,255,255,0.04)'
              : '#F7F4EF'
          : 'transparent',
        border: 'none',
        cursor: 'pointer',
        ...body('0.82rem', color),
        fontWeight: 500,
        textAlign: 'left',
        transition: 'background 0.15s ease',
      }}
    >
      {icon && <span style={{ opacity: 0.7, display: 'flex' }}>{icon}</span>}
      {label}
    </button>
  );
}

// ─── NAVBAR ────────────────────────────────────────────────────────────────────
const Navbar = () => {
  const { theme, toggleTheme, lang, setLang, t, user, logout } = useAppStore();
  const dark = theme === 'dark';
  const location = useLocation();
  const navigate = useNavigate();

  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showDotMenu, setShowDotMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setShowLangMenu(false);
      if (dotRef.current && !dotRef.current.contains(e.target as Node)) setShowDotMenu(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    setShowMobileMenu(false);
    navigate('/');
  };

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.explore'), path: '/explore' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.info'), path: '/info' },
    ...(user ? [{ name: 'Dashboard', path: '/dashboard' }] : []),
  ];

  const isActive = (path: string) => location.pathname === path;
  const userInitials = user?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || '?';
  const coinBalance = user?.coins ?? 0;
  const hasPass = user?.activePass && new Date(user.activePass.expiresAt) > new Date();

  const iconBtn = (onClick: () => void, children: React.ReactNode, active = false) => {
    const [hov, setHov] = useState(false);
    return (
      <button
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          background: active || hov
            ? dark ? 'rgba(255,255,255,0.07)' : '#EDE8E0'
            : 'transparent',
          transition: 'background 0.15s ease',
        }}
      >
        {children}
      </button>
    );
  };

  const iconColor = dark ? 'rgba(247,244,239,0.55)' : '#6B6860';

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
      `}</style>

      {/* ── Desktop Navbar ── */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: dark ? `${DARK_BG}ee` : `${LIGHT_BG}ee`,
          backdropFilter: 'blur(18px)',
          borderBottom: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '64px',
          }}
        >
          {/* ── Logo ── */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: '2px' }}>
            <span style={{ ...display('1.45rem', true, 700), color: dark ? '#F7F4EF' : '#0E1320' }}>Trav</span>
            <span style={{ ...display('1.45rem', false, 300), color: dark ? 'rgba(247,244,239,0.38)' : 'rgba(14,19,32,0.38)' }}>AI</span>
          </Link>

          {/* ── Center nav links ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navLinks.map(item => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  ...body('0.8rem', isActive(item.path) ? GOLD : dark ? 'rgba(247,244,239,0.55)' : '#6B6860'),
                  fontWeight: isActive(item.path) ? 600 : 400,
                  textDecoration: 'none',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  background: isActive(item.path) ? GOLD_DIM : 'transparent',
                  letterSpacing: '0.04em',
                  transition: 'background 0.15s ease, color 0.15s ease',
                }}
                onMouseEnter={e => {
                  if (!isActive(item.path)) {
                    (e.target as HTMLElement).style.background = dark ? 'rgba(255,255,255,0.05)' : '#EDE8E0';
                    (e.target as HTMLElement).style.color = dark ? '#F7F4EF' : '#0E1320';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive(item.path)) {
                    (e.target as HTMLElement).style.background = 'transparent';
                    (e.target as HTMLElement).style.color = dark ? 'rgba(247,244,239,0.55)' : '#6B6860';
                  }
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* ── Right side ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>

            {/* Search */}
            <div style={{ position: 'relative', width: '260px' }}>
              <Search
                size={14}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: iconColor,
                }}
              />
              <input
                type="text"
                placeholder={t('nav.search')}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                style={{
                  width: '100%',
                  paddingLeft: '34px',
                  paddingRight: '12px',
                  paddingTop: '8px',
                  paddingBottom: '8px',
                  borderRadius: '999px',
                  border: `1px solid ${searchFocused ? GOLD : dark ? DARK_BORD : LIGHT_BORD}`,
                  background: dark ? 'rgba(255,255,255,0.05)' : '#fff',
                  ...body('0.8rem', dark ? 'rgba(247,244,239,0.8)' : '#0E1320'),
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                }}
              />
            </div>

            {/* Language */}
            <div ref={langRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '7px 10px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  background: showLangMenu ? GOLD_DIM : 'transparent',
                  transition: 'background 0.15s ease',
                }}
              >
                <Globe size={16} style={{ color: showLangMenu ? GOLD : iconColor }} />
                <span style={{ ...lbl(showLangMenu ? GOLD : iconColor) }}>{lang === 'en' ? 'EN' : 'HI'}</span>
              </button>
              {showLangMenu && (
                <DropMenu dark={dark}>
                  {([['en', 'English', '🇬🇧'], ['hi', 'हिंदी', '🇮🇳']] as [Lang, string, string][]).map(([code, label, flag]) => (
                    <DropItem
                      key={code}
                      icon={<span style={{ fontSize: '14px' }}>{flag}</span>}
                      label={label}
                      dark={dark}
                      gold={lang === code}
                      onClick={() => { setLang(code); setShowLangMenu(false); }}
                    />
                  ))}
                </DropMenu>
              )}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: 'transparent',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = dark ? 'rgba(255,255,255,0.07)' : '#EDE8E0')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              {dark
                ? <Sun size={17} style={{ color: GOLD }} />
                : <Moon size={17} style={{ color: iconColor }} />}
            </button>

            {/* More menu */}
            <div ref={dotRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setShowDotMenu(!showDotMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  background: showDotMenu ? GOLD_DIM : 'transparent',
                  transition: 'background 0.15s ease',
                }}
              >
                <MoreVertical size={17} style={{ color: showDotMenu ? GOLD : iconColor }} />
              </button>
              {showDotMenu && (
                <DropMenu dark={dark}>
                  <DropItem icon={<HelpCircle size={15} />} label={lang === 'en' ? 'Help & Support' : 'सहायता'} dark={dark} onClick={() => setShowDotMenu(false)} />
                  <DropItem icon={<Gift size={15} />} label={lang === 'en' ? 'Refer & Earn' : 'रेफर करें'} dark={dark} onClick={() => setShowDotMenu(false)} />
                </DropMenu>
              )}
            </div>

            {/* Divider */}
            <div style={{ width: '1px', height: '24px', background: dark ? DARK_BORD : LIGHT_BORD, margin: '0 4px' }} />

            {/* Auth area */}
            {user ? (
              <div ref={userRef} style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '4px 10px 4px 4px',
                    borderRadius: '999px',
                    border: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
                    background: showUserMenu ? GOLD_DIM : 'transparent',
                    cursor: 'pointer',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <div
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${GOLD}, #a07840)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        ...body('0.7rem', '#080C18'),
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                      }}
                    >
                      {userInitials}
                    </div>
                    {hasPass && (
                      <div style={{ position: 'absolute', top: '-3px', right: '-3px', width: '13px', height: '13px', background: GOLD, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Crown size={8} style={{ color: '#080C18' }} />
                      </div>
                    )}
                  </div>
                  <ChevronDown size={13} style={{ color: iconColor }} />
                </button>

                {showUserMenu && (
                  <DropMenu dark={dark}>
                    {/* User header */}
                    <div
                      style={{
                        padding: '14px 16px',
                        borderBottom: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
                        background: dark ? 'rgba(255,255,255,0.03)' : '#F7F4EF',
                      }}
                    >
                      <p style={{ ...display('1rem', false, 700), color: dark ? '#F7F4EF' : '#0E1320', lineHeight: 1 }}>{user.name}</p>
                      <p style={{ ...body('0.75rem', dark ? 'rgba(247,244,239,0.4)' : '#9E9A93'), marginTop: '3px', fontWeight: 300 }}>{user.email}</p>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '8px', alignItems: 'center' }}>
                        <span style={{ ...lbl(GOLD) }}>🪙 {coinBalance} coins</span>
                        {hasPass && <span style={{ ...lbl(GOLD) }}>👑 {user.activePass?.type}</span>}
                      </div>
                    </div>
                    {/* Links */}
                    <div style={{ padding: '6px 0' }}>
                      {[
                        { icon: <User size={14} />, label: t('nav.profile'), to: '/dashboard' },
                        { icon: <MapPin size={14} />, label: t('nav.myTrips'), to: '/dashboard' },
                        { icon: <Heart size={14} />, label: t('nav.wishlist'), to: '/dashboard' },
                        { icon: <Coins size={14} />, label: t('nav.coins'), to: '/dashboard' },
                        { icon: <Settings size={14} />, label: t('nav.settings'), to: '/dashboard' },
                      ].map(item => (
                        <Link
                          key={item.label}
                          to={item.to}
                          onClick={() => setShowUserMenu(false)}
                          style={{ textDecoration: 'none' }}
                        >
                          <DropItem icon={item.icon} label={item.label} dark={dark} />
                        </Link>
                      ))}
                      {user.isAdmin && (
                        <Link to="/admin" onClick={() => setShowUserMenu(false)} style={{ textDecoration: 'none' }}>
                          <DropItem icon={<LayoutDashboard size={14} />} label="Admin Panel" dark={dark} gold />
                        </Link>
                      )}
                    </div>
                    <div style={{ borderTop: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}` }}>
                      <DropItem icon={<LogOut size={14} />} label={t('nav.logout')} dark={dark} danger onClick={handleLogout} />
                    </div>
                  </DropMenu>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link
                  to="/login"
                  style={{
                    ...body('0.8rem', dark ? 'rgba(247,244,239,0.65)' : '#6B6860'),
                    fontWeight: 500,
                    textDecoration: 'none',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    letterSpacing: '0.04em',
                    transition: 'color 0.15s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = dark ? '#F7F4EF' : '#0E1320')}
                  onMouseLeave={e => (e.currentTarget.style.color = dark ? 'rgba(247,244,239,0.65)' : '#6B6860')}
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/signup"
                  style={{
                    ...body('0.78rem', '#080C18'),
                    fontWeight: 600,
                    textDecoration: 'none',
                    padding: '8px 18px',
                    borderRadius: '999px',
                    background: GOLD,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    transition: 'opacity 0.15s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                >
                  {t('nav.signup')}
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              style={{
                display: 'none', // shown via media query workaround below
                padding: '8px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: 'transparent',
              }}
              className="lg-hide-show"
            >
              {showMobileMenu
                ? <X size={20} style={{ color: dark ? '#F7F4EF' : '#0E1320' }} />
                : <Menu size={20} style={{ color: dark ? '#F7F4EF' : '#0E1320' }} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile full-screen menu ── */}
      {showMobileMenu && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 40,
            background: dark ? DARK_BG : LIGHT_BG,
            paddingTop: '80px',
            paddingLeft: '2rem',
            paddingRight: '2rem',
            overflowY: 'auto',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {navLinks.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setShowMobileMenu(false)}
                style={{
                  ...display('1.6rem', false, isActive(item.path) ? 700 : 400),
                  color: isActive(item.path) ? GOLD : dark ? 'rgba(247,244,239,0.7)' : '#6B6860',
                  textDecoration: 'none',
                  padding: '12px 0',
                  borderBottom: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
                  letterSpacing: '-0.02em',
                }}
              >
                {item.name}
              </Link>
            ))}

            <div style={{ marginTop: '2rem' }}>
              {user ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {/* User card */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '14px 16px',
                      borderRadius: '14px',
                      background: dark ? 'rgba(255,255,255,0.04)' : '#fff',
                      border: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
                      marginBottom: '8px',
                    }}
                  >
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: `linear-gradient(135deg, ${GOLD}, #a07840)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...body('0.85rem', '#080C18'), fontWeight: 700 }}>
                      {userInitials}
                    </div>
                    <div>
                      <p style={{ ...display('1rem', false, 700), color: dark ? '#F7F4EF' : '#0E1320', lineHeight: 1 }}>{user.name}</p>
                      <p style={{ ...lbl(GOLD), marginTop: '4px' }}>🪙 {coinBalance} coins</p>
                    </div>
                  </div>
                  {[
                    { label: t('nav.profile'), to: '/dashboard' },
                    { label: t('nav.coins'), to: '/dashboard' },
                    { label: t('nav.settings'), to: '/dashboard' },
                  ].map(item => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setShowMobileMenu(false)}
                      style={{
                        ...body('0.9rem', dark ? 'rgba(247,244,239,0.65)' : '#6B6860'),
                        textDecoration: 'none',
                        padding: '12px 4px',
                        borderBottom: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
                        fontWeight: 400,
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                  {user.isAdmin && (
                    <Link to="/admin" onClick={() => setShowMobileMenu(false)} style={{ ...body('0.9rem', GOLD), textDecoration: 'none', padding: '12px 4px', borderBottom: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`, fontWeight: 500 }}>
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    style={{ ...body('0.9rem', '#EF4444'), background: 'none', border: 'none', cursor: 'pointer', padding: '12px 4px', textAlign: 'left', fontWeight: 500, marginTop: '4px' }}
                  >
                    {t('nav.logout')}
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <Link
                    to="/login"
                    onClick={() => setShowMobileMenu(false)}
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '14px',
                      borderRadius: '12px',
                      border: `1px solid ${dark ? DARK_BORD : LIGHT_BORD}`,
                      ...body('0.85rem', dark ? '#F7F4EF' : '#0E1320'),
                      fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setShowMobileMenu(false)}
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '14px',
                      borderRadius: '12px',
                      background: GOLD,
                      ...body('0.85rem', '#080C18'),
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                    }}
                  >
                    {t('nav.signup')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
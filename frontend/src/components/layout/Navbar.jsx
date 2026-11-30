/**
 * File: src/components/layout/Navbar.jsx
 * Purpose: Global responsive navigation, theme preference menu and account controls.
 * Used by: App shell on every non-auth page.
 */
import { Menu, Moon, Plane, Sun, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const publicLinks = [['/', 'Home'], ['/explore', 'Explore'], ['/planner', 'AI Planner'], ['/about', 'About']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { preference, setPreference } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user ? [...publicLinks, ['/trips', 'My Trips'], ...(user.isAdmin ? [['/admin', 'Admin']] : [])] : publicLinks;

  function cycleTheme() {
    const order = ['system', 'light', 'dark'];
    setPreference(order[(order.indexOf(preference) + 1) % order.length]);
  }

  function signOut() { logout(); setOpen(false); navigate('/'); }

  return <header className="site-header">
    <nav className="navbar" aria-label="Primary navigation">
      <Link className="brand" to="/" onClick={() => setOpen(false)}><Plane aria-hidden="true" /><span>Trav<strong>AI</strong></span></Link>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <div className={`nav-content ${open ? 'is-open' : ''}`} id="main-navigation">
        <div className="nav-links">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}</div>
        <div className="nav-actions">
          <button className="theme-button" onClick={cycleTheme} title={`Theme: ${preference}. Activate to change.`} aria-label={`Theme preference: ${preference}. Activate to change.`}>{preference === 'dark' ? <Moon /> : <Sun />}<span>{preference}</span></button>
          {user ? <><Link className="profile-link" to="/profile" onClick={() => setOpen(false)}><UserRound /> <span>{user.name.split(' ')[0]}</span></Link><button className="text-button" onClick={signOut}>Log out</button></> : <><Link className="text-button" to="/login" onClick={() => setOpen(false)}>Log in</Link><Link className="button button--small" to="/register" onClick={() => setOpen(false)}>Sign up</Link></>}
        </div>
      </div>
    </nav>
  </header>;
}

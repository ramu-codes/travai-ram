/** File: src/components/layout/Footer.jsx — Truthful site navigation, brand and repository link. */
import { Plane } from 'lucide-react';
import { Link } from 'react-router';
export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-brand"><Link className="brand" to="/"><Plane /><span>Trav<strong>AI</strong></span></Link><p>Plan smarter. Explore more. Travel better.</p><p className="footer-signature">Made with ♡ by Ram</p></div>
    <div><strong>Explore</strong><div className="footer-links"><Link to="/explore">Destinations</Link><Link to="/planner">AI Planner</Link><Link to="/trips">My trips</Link></div></div>
    <div><strong>TravAI</strong><div className="footer-links"><Link to="/about">About</Link><a href="https://github.com/ramu-codes/travai-ram" target="_blank" rel="noreferrer">GitHub</a></div></div>
    <p className="footer-note">AI plans and costs are estimates. Verify important details before booking.</p>
  </footer>;
}

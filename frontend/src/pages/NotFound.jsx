/** File: src/pages/NotFound.jsx — Friendly fallback for unknown client routes. */
import Button from '../components/ui/Button';
export default function NotFound() { return <div className="not-found"><p className="eyebrow">404 · Route not found</p><h1>This path is off the map.</h1><p>Return home or continue exploring destinations across India.</p><div><Button to="/">Go home</Button><Button to="/explore" variant="secondary">Explore destinations</Button></div></div>; }

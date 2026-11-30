/**
 * File: src/components/destinations/DestinationCard.jsx
 * Purpose: Displays truthful destination metadata and a favourite action.
 * Props: destination object and optional onFavourite callback.
 */
import { Heart, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { useGlassReflection } from '../../hooks/useGlassReflection';

export default function DestinationCard({ destination, onFavourite }) {
  const ref = useGlassReflection();
  const image = destination.images?.[0] || destination.gallery?.[0];
  return <article ref={ref} className="glass destination-card">
    <div className="destination-card__image-wrap">
      {image ? <img src={image} alt={`${destination.name}, ${destination.state}`} loading="lazy" /> : <div className="image-placeholder" aria-label="No destination photo available" />}
      {onFavourite && <button className="icon-button favourite-button" onClick={() => onFavourite(destination)} aria-label={`Save ${destination.name} to favourites`}><Heart size={18} /></button>}
    </div>
    <div className="destination-card__body">
      <div className="card-kicker"><MapPin size={14} /> {destination.state} · {destination.categories?.[0] || destination.category || 'Destination'}</div>
      <h3>{destination.name}</h3>
      <p>{destination.description}</p>
      <Link to={`/destinations/${destination.slug || destination._id}`}>Explore destination</Link>
    </div>
  </article>;
}

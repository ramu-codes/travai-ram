/** File: src/components/ui/StatusState.jsx — Accessible loading, empty and error feedback. */
import { AlertCircle, Compass } from 'lucide-react';
export function LoadingSkeleton({ count = 3 }) { return <div className="card-grid" aria-busy="true" aria-label="Loading destinations">{Array.from({ length: count }, (_, index) => <div className="skeleton" key={index}><span /><span /><span /></div>)}</div>; }
export function EmptyState({ title = 'Nothing to show yet', message = 'Try changing your filters.' }) { return <div className="status-state"><Compass aria-hidden="true" /><h3>{title}</h3><p>{message}</p></div>; }
export function ErrorState({ message, onRetry }) { return <div className="status-state status-state--error" role="alert"><AlertCircle aria-hidden="true" /><h3>Something went wrong</h3><p>{message}</p>{onRetry && <button className="button button--secondary" onClick={onRetry}>Try again</button>}</div>; }

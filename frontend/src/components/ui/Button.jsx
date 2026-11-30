/** File: src/components/ui/Button.jsx — Shared button/link visual treatment and loading state. */
import { Link } from 'react-router';
export default function Button({ to, variant = 'primary', loading = false, className = '', children, ...props }) {
  const classes = `button button--${variant} ${className}`.trim();
  if (to) return <Link className={classes} to={to} {...props}>{children}</Link>;
  return <button className={classes} disabled={loading || props.disabled} {...props}>{loading ? 'Please wait…' : children}</button>;
}

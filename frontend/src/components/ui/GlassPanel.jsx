/** File: src/components/ui/GlassPanel.jsx — Reusable approved glass material with pointer reflection. */
import { useGlassReflection } from '../../hooks/useGlassReflection';
export default function GlassPanel({ as: Element = 'div', className = '', children, ...props }) {
  const ref = useGlassReflection();
  return <Element ref={ref} className={`glass ${className}`.trim()} {...props}>{children}</Element>;
}

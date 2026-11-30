/**
 * File: src/hooks/useGlassReflection.js
 * Purpose: Updates CSS reflection coordinates without causing React rerenders.
 * Used by: GlassPanel and DestinationCard.
 * Performance: requestAnimationFrame throttles pointer work; touch input is ignored.
 */
import { useEffect, useRef } from 'react';

export function useGlassReflection() {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia('(pointer: coarse)').matches) return undefined;
    let frame;
    function handleMove(event) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = element.getBoundingClientRect();
        element.style.setProperty('--x', `${event.clientX - box.left}px`);
        element.style.setProperty('--y', `${event.clientY - box.top}px`);
      });
    }
    element.addEventListener('pointermove', handleMove);
    return () => { element.removeEventListener('pointermove', handleMove); cancelAnimationFrame(frame); };
  }, []);
  return ref;
}

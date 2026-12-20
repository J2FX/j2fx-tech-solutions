import { useReducedMotion } from 'framer-motion';

export function useReveal() {
  const reduced = useReducedMotion();
  return (index = 0) => ({
    initial: reduced || typeof window === 'undefined' || !('IntersectionObserver' in window)
      ? false as const : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px 80px 0px' },
    transition: { duration: reduced ? 0 : 0.6, ease: 'easeOut', delay: reduced ? 0 : (index % 4) * 0.08 },
  });
}

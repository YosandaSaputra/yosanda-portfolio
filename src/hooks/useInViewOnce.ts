import { useEffect, useRef, useState } from 'react';

interface UseInViewOnceOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Lightweight one-shot IntersectionObserver hook for GPU CSS transitions on mobile.
 * Fires once when the element enters view and disconnects immediately (zero scroll-listener overhead).
 */
export function useInViewOnce<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.05,
  rootMargin = '0px',
}: UseInViewOnceOptions = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, threshold, rootMargin]);

  return { ref, inView };
}

import { useEffect, useRef, useState } from 'react';

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setIsVisible(true);
      return;
    }

    const revealIfInOrAboveView = () => {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.94) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveView()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setIsVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    const onScroll = () => {
      if (revealIfInOrAboveView()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    // Safety guarantee: never leave sections hidden if observer callbacks are delayed
    const safetyTimer = window.setTimeout(() => {
      setIsVisible(true);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    }, 1500);

    observer.observe(element);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return { ref, isVisible };
}

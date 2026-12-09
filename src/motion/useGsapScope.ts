import { useEffect, useRef, type DependencyList, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapScope<T extends HTMLElement>(
  setup: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; root: T }) => void,
  deps: DependencyList = []
): RefObject<T | null> {
  const scopeRef = useRef<T | null>(null);

  useEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        setup({ gsap, ScrollTrigger, root });
      });
    }, root);

    return () => {
      ctx.revert();
      mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}

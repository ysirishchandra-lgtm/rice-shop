import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  isFinePointerDevice,
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_LIMITS,
  OPENING_SESSION_KEY,
  prefersReducedMotion,
} from './tokens';

gsap.registerPlugin(ScrollTrigger);

interface MotionContextValue {
  openingVisible: boolean;
  heroReady: boolean;
  completeOpening: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  openingVisible: false,
  heroReady: true,
  completeOpening: () => {},
});

export function useMotionState() {
  return useContext(MotionContext);
}

function shouldShowInitialOpening(): boolean {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  try {
    return window.sessionStorage.getItem(OPENING_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [openingVisible, setOpeningVisible] = useState<boolean>(shouldShowInitialOpening);
  const [heroReady, setHeroReady] = useState<boolean>(() => !shouldShowInitialOpening());

  const completeOpening = useCallback(() => {
    try {
      window.sessionStorage.setItem(OPENING_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setOpeningVisible(false);
    setHeroReady(true);
  }, []);

  // Global scroll progress bar + desktop-only magnetic primary buttons
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // Thin golden scroll-progress indicator inside sticky header
      const progressBar = document.querySelector<HTMLElement>('.scroll-progress-bar');
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 0 });
        gsap.to(progressBar, {
          scaleX: 1,
          ease: MOTION_EASE.linear,
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        });
      }

      // Magnetic primary CTA buttons on fine-pointer desktop devices only
      mm.add('(hover: hover) and (pointer: fine)', () => {
        if (!isFinePointerDevice()) return;
        const buttons = document.querySelectorAll<HTMLElement>('.btn-magnetic');
        const maxMove = MOTION_LIMITS.magneticButtonPx;

        buttons.forEach((btn) => {
          const xTo = gsap.quickTo(btn, 'x', {
            duration: MOTION_DURATIONS.micro,
            ease: MOTION_EASE.editorial,
          });
          const yTo = gsap.quickTo(btn, 'y', {
            duration: MOTION_DURATIONS.micro,
            ease: MOTION_EASE.editorial,
          });

          const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            const rect = btn.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            xTo(Math.max(-maxMove, Math.min(maxMove, relX * maxMove * 2)));
            yTo(Math.max(-maxMove, Math.min(maxMove, relY * maxMove * 2)));
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          btn.addEventListener('pointermove', onMove);
          btn.addEventListener('pointerleave', onLeave);
          btn.addEventListener('blur', onLeave);

          cleanups.push(() => {
            btn.removeEventListener('pointermove', onMove);
            btn.removeEventListener('pointerleave', onLeave);
            btn.removeEventListener('blur', onLeave);
            gsap.set(btn, { x: 0, y: 0 });
          });
        });
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <MotionContext.Provider value={{ openingVisible, heroReady, completeOpening }}>
      {children}
    </MotionContext.Provider>
  );
}

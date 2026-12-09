import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MOTION_EASE, OPENING_SESSION_KEY, prefersReducedMotion } from '../motion/tokens';
import { useMotionState } from '../motion/MotionProvider';

const CONVERGING_GRAINS = [
  { id: 'g1', startX: -120, startY: -86, rot: -32 },
  { id: 'g2', startX: 118, startY: -92, rot: 28 },
  { id: 'g3', startX: -156, startY: -18, rot: -64 },
  { id: 'g4', startX: 158, startY: -12, rot: 62 },
  { id: 'g5', startX: -134, startY: 64, rot: -115 },
  { id: 'g6', startX: 132, startY: 68, rot: 112 },
  { id: 'g7', startX: -52, startY: -128, rot: -14 },
  { id: 'g8', startX: 54, startY: -126, rot: 16 },
] as const;

export function SignatureOpening() {
  const { openingVisible, completeOpening } = useMotionState();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dismissedRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const dismissNow = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    try {
      window.sessionStorage.setItem(OPENING_SESSION_KEY, '1');
    } catch {
      // Ignore storage failures
    }
    if (tlRef.current) {
      tlRef.current.kill();
    }
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) {
      completeOpening();
      return;
    }
    gsap.to(el, {
      opacity: 0,
      duration: 0.25,
      ease: MOTION_EASE.editorial,
      onComplete: completeOpening,
    });
  }, [completeOpening]);

  useEffect(() => {
    if (!openingVisible) return;
    const root = rootRef.current;
    if (!root) return;

    const onKeyOrPointer = () => dismissNow();
    window.addEventListener('keydown', onKeyOrPointer, { once: true });
    window.addEventListener('wheel', onKeyOrPointer, { once: true, passive: true });
    window.addEventListener('touchstart', onKeyOrPointer, { once: true, passive: true });

    // Non-blocking safety guarantee (never exceed 1.7s even if browser throttles)
    const safetyTimer = window.setTimeout(() => {
      if (!dismissedRef.current) {
        dismissedRef.current = true;
        completeOpening();
      }
    }, 1700);

    const ctx = gsap.context(() => {
      const grains = gsap.utils.toArray<SVGElement>('.opening-grain', root);
      const emblem = root.querySelector<HTMLElement>('.opening-crest');
      const wordmark = root.querySelector<HTMLElement>('.opening-brand-name');
      const rule = root.querySelector<HTMLElement>('.opening-rule');

      gsap.set(emblem, { opacity: 0, scale: 0.94 });
      gsap.set(wordmark, { opacity: 0, y: 8 });
      gsap.set(rule, { scaleX: 0 });

      grains.forEach((g, idx) => {
        const cfg = CONVERGING_GRAINS[idx];
        gsap.set(g, {
          x: cfg.startX,
          y: cfg.startY,
          rotation: cfg.rot,
          opacity: 0,
          scale: 0.85,
          transformOrigin: 'center center',
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          if (!dismissedRef.current) {
            dismissedRef.current = true;
            completeOpening();
          }
        },
      });
      tlRef.current = tl;

      // 0 - 300ms: Golden rice grains appear softly on Forest Green canvas
      tl.to(
        grains,
        {
          opacity: 0.95,
          scale: 1,
          duration: 0.28,
          stagger: 0.02,
          ease: MOTION_EASE.editorial,
        },
        0
      );

      // 300 - 850ms: Coordinated convergence toward central emblem
      tl.to(
        grains,
        {
          x: 0,
          y: -18,
          rotation: 0,
          scale: 0.55,
          opacity: 0,
          duration: 0.55,
          stagger: 0.018,
          ease: MOTION_EASE.curtain,
        },
        0.3
      );

      // 850 - 1150ms: Reveal approved Harihara Traders crest without distortion
      tl.to(
        emblem,
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: MOTION_EASE.editorial,
        },
        0.82
      )
        .to(
          rule,
          {
            scaleX: 1,
            duration: 0.25,
            ease: MOTION_EASE.editorial,
          },
          0.9
        )
        .to(
          wordmark,
          {
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: MOTION_EASE.editorial,
          },
          0.92
        );

      // 1150 - 1480ms: Transition smoothly upward into cinematic homepage
      tl.to(
        root,
        {
          yPercent: -100,
          duration: 0.34,
          ease: MOTION_EASE.curtain,
        },
        1.14
      );
    }, root);

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKeyOrPointer);
      window.removeEventListener('wheel', onKeyOrPointer);
      window.removeEventListener('touchstart', onKeyOrPointer);
      ctx.revert();
    };
  }, [openingVisible, completeOpening, dismissNow]);

  if (!openingVisible) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="signature-opening"
      role="presentation"
      onClick={dismissNow}
    >
      <div className="opening-stage">
        <svg
          className="opening-grains-svg"
          viewBox="0 0 360 280"
          fill="none"
          aria-hidden="true"
        >
          {CONVERGING_GRAINS.map((grain) => (
            <ellipse
              key={grain.id}
              className="opening-grain"
              cx="180"
              cy="140"
              rx="5.5"
              ry="13"
              fill="#C49A48"
            />
          ))}
        </svg>

        <div className="opening-crest">
          <img
            src="/assets/brand/logo-emblem.png"
            alt=""
            width={68}
            height={82}
            className="opening-emblem-img"
          />
          <span className="opening-rule" />
          <span className="opening-brand-name">HARIHARA TRADERS</span>
        </div>
      </div>
    </div>
  );
}

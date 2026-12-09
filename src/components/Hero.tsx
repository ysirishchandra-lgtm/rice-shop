import { useCallback, useEffect, useRef, useState } from 'react';
import { businessConfig } from '../config/business';
import {
  isFinePointerDevice,
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_LIMITS,
} from '../motion/tokens';
import { useMotionState } from '../motion/MotionProvider';
import { useGsapScope } from '../motion/useGsapScope';
import { MapPinIcon, PhoneIcon } from './Icons';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

type VideoPhase = 'idle' | 'playing' | 'paused' | 'settled';

export function Hero() {
  const { hero, brand, contact, products } = businessConfig;
  const hasProducts = products.length > 0;
  const { heroReady } = useMotionState();

  const mediaStageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const videoPhaseRef = useRef<VideoPhase>('idle');

  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 960px)').matches
      : true
  );
  const [videoEligible, setVideoEligible] = useState(false);
  const [videoPhase, setVideoPhase] = useState<VideoPhase>('idle');
  const [videoFailed, setVideoFailed] = useState(false);

  const updateVideoPhase = useCallback((next: VideoPhase) => {
    videoPhaseRef.current = next;
    setVideoPhase(next);
  }, []);

  // Responsive viewport + reduced-motion + network / data-saving check (all devices)
  useEffect(() => {
    if (!hero.videoMp4Src && !hero.videoWebmSrc && !hero.videoMobileMp4Src && !hero.videoMobileWebmSrc) {
      return;
    }

    const evaluate = () => {
      const desktop = window.matchMedia('(min-width: 960px)').matches;
      setIsDesktopViewport(desktop);

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const conn = (navigator as Navigator & { connection?: NetworkInformationLike })
        .connection;
      const isSlowOrSaveData =
        Boolean(conn?.saveData) ||
        conn?.effectiveType === 'slow-2g' ||
        conn?.effectiveType === '2g';

      setVideoEligible(!prefersReduced && !isSlowOrSaveData);
    };

    evaluate();
    const vpMql = window.matchMedia('(min-width: 960px)');
    const rmMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    vpMql.addEventListener('change', evaluate);
    rmMql.addEventListener('change', evaluate);
    return () => {
      vpMql.removeEventListener('change', evaluate);
      rmMql.removeEventListener('change', evaluate);
    };
  }, [hero.videoMp4Src, hero.videoWebmSrc, hero.videoMobileMp4Src, hero.videoMobileWebmSrc]);

  const activeWebmSrc = isDesktopViewport ? hero.videoWebmSrc : hero.videoMobileWebmSrc;
  const activeMp4Src = isDesktopViewport ? hero.videoMp4Src : hero.videoMobileMp4Src;
  const activePosterSrc = isDesktopViewport
    ? (hero.videoPosterSrc ?? hero.desktopImageSrc)
    : (hero.videoMobilePosterSrc ?? hero.mobileImageSrc);

  // Trigger muted, inline play-once sequence once Hero entrance is ready (Android Chrome, iOS Safari & desktop)
  useEffect(() => {
    if (!videoEligible || !heroReady || videoFailed) return;
    const video = videoRef.current;
    if (!video) return;
    if (videoPhaseRef.current !== 'idle') return;

    // Enforce muted & inline attributes required by iOS Safari and Android Chrome
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    let cancelled = false;
    const startPlayback = async () => {
      try {
        video.currentTime = 0;
        await video.play();
        if (!cancelled) {
          updateVideoPhase('playing');
        }
      } catch {
        // Autoplay blocked (e.g. Low Power Mode): keep crisp static WebP and surface Play Film control
        if (!cancelled) {
          updateVideoPhase('paused');
        }
      }
    };

    const timer = window.setTimeout(startPlayback, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [videoEligible, heroReady, videoFailed, isDesktopViewport, updateVideoPhase]);

  // Pause automatically when hero scrolls offscreen; resume without reset if unfinished
  useEffect(() => {
    if (!videoEligible || videoFailed) return;
    const video = videoRef.current;
    const stage = mediaStageRef.current;
    if (!video || !stage || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            if (!video.paused && videoPhaseRef.current === 'playing') {
              video.pause();
            }
          } else if (
            videoPhaseRef.current === 'playing' &&
            video.paused &&
            !video.ended &&
            !userPausedRef.current
          ) {
            video.muted = true;
            video.play().catch(() => {
              updateVideoPhase('paused');
            });
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, [videoEligible, videoFailed, updateVideoPhase]);

  const handleTogglePlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    if (videoPhase === 'playing') {
      userPausedRef.current = true;
      video.pause();
      updateVideoPhase('paused');
      return;
    }

    userPausedRef.current = false;
    video.muted = true;
    video.playsInline = true;
    if (videoPhase === 'settled' || video.ended) {
      video.currentTime = 0;
    }
    try {
      await video.play();
      updateVideoPhase('playing');
    } catch {
      updateVideoPhase('paused');
    }
  }, [videoPhase, updateVideoPhase]);

  const heroRef = useGsapScope<HTMLElement>(
    ({ gsap, root }) => {
      if (!heroReady) return;

      const eyebrow = root.querySelector('.hero-eyebrow');
      const lines = gsap.utils.toArray<HTMLElement>('.hero-line', root);
      const goldRule = root.querySelector('.hero-gold-rule');
      const subtitle = root.querySelector('.hero-subtitle');
      const actions = root.querySelector('.hero-actions');
      const mediaStage = mediaStageRef.current;

      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.editorial } });

      tl.from(eyebrow, { opacity: 0, x: -12, duration: 0.55 }, 0)
        .from(
          lines,
          {
            yPercent: 108,
            duration: 0.9,
            stagger: 0.12,
          },
          0.08
        )
        .from(
          goldRule,
          {
            scaleX: 0,
            duration: 0.65,
          },
          0.32
        )
        .from(
          subtitle,
          {
            opacity: 0,
            y: 14,
            duration: 0.65,
          },
          0.38
        )
        .from(
          actions,
          {
            opacity: 0,
            y: 14,
            duration: 0.6,
          },
          0.48
        );

      if (mediaStage) {
        tl.from(
          mediaStage,
          {
            scale: 1.04,
            duration: MOTION_DURATIONS.hero,
            ease: MOTION_EASE.editorial,
          },
          0
        );
      }

      // Desktop-only subtle scroll parallax & pointer depth (<= 6px); disabled on touch/mobile
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px) and (hover: hover) and (pointer: fine)', () => {
        const stage = mediaStageRef.current;
        if (!stage || !isFinePointerDevice()) return;

        gsap.to(stage, {
          yPercent: 5,
          ease: MOTION_EASE.linear,
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4,
          },
        });

        const maxShift = MOTION_LIMITS.heroPointerPx;
        const xTo = gsap.quickTo(stage, 'x', {
          duration: 0.55,
          ease: MOTION_EASE.editorial,
        });

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          const rect = root.getBoundingClientRect();
          const normX = (e.clientX - rect.left) / rect.width - 0.5;
          xTo(Math.max(-maxShift, Math.min(maxShift, -normX * maxShift * 2)));
        };

        const onPointerLeave = () => {
          xTo(0);
        };

        root.addEventListener('pointermove', onPointerMove);
        root.addEventListener('pointerleave', onPointerLeave);

        return () => {
          root.removeEventListener('pointermove', onPointerMove);
          root.removeEventListener('pointerleave', onPointerLeave);
          gsap.set(stage, { x: 0, yPercent: 0 });
        };
      });
    },
    [heroReady]
  );

  const showActiveVideo =
    videoEligible && !videoFailed && (videoPhase === 'playing' || videoPhase === 'paused');

  const controlLabel =
    videoPhase === 'playing'
      ? 'Pause Film'
      : videoPhase === 'settled'
        ? 'Replay Film'
        : 'Play Film';

  return (
    <section id="home" ref={heroRef} className="hero hero--editorial">
      <div className="hero-backdrop">
        <div ref={mediaStageRef} className="hero-media-stage">
          <picture className="hero-picture">
            <source
              media="(min-width: 960px)"
              srcSet={hero.desktopImageSrcSet}
              sizes="100vw"
            />
            <img
              src={hero.mobileImageSrc}
              alt={hero.imageAlt}
              width={720}
              height={540}
              fetchPriority="high"
              decoding="async"
              className="hero-media-el"
            />
          </picture>

          {videoEligible && !videoFailed && (
            <video
              key={isDesktopViewport ? 'desktop-video' : 'mobile-video'}
              ref={videoRef}
              className={`hero-media-el hero-video-layer${showActiveVideo ? ' is-active' : ''}`}
              autoPlay
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              poster={activePosterSrc}
              aria-hidden="true"
              onEnded={() => updateVideoPhase('settled')}
              onError={() => setVideoFailed(true)}
            >
              {activeWebmSrc && (
                <source src={activeWebmSrc} type="video/webm" />
              )}
              {activeMp4Src && (
                <source src={activeMp4Src} type="video/mp4" />
              )}
            </video>
          )}
        </div>

        {videoEligible && !videoFailed && heroReady && (
          <button
            type="button"
            className="hero-film-control"
            onClick={handleTogglePlayback}
            aria-label={controlLabel}
          >
            <span className="hero-film-dot" aria-hidden="true" />
            <span>{controlLabel}</span>
          </button>
        )}
      </div>

      <div className="container hero-stage">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">{hero.eyebrow}</p>
          <h1 className="hero-title" aria-label={hero.headline}>
            <span className="hero-line-mask">
              <span className="hero-line">Rooted in Tradition.</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line">Focused on Quality.</span>
            </span>
          </h1>
          <span className="hero-gold-rule" aria-hidden="true" />
          <p className="hero-subtitle">{hero.supportingText}</p>

          <div className="hero-actions">
            {hasProducts ? (
              <a href="#products" className="btn btn-primary btn-magnetic">
                Explore Our Products
              </a>
            ) : (
              <a href="#contact" className="btn btn-primary btn-magnetic">
                <MapPinIcon />
                Visit Our Store
              </a>
            )}

            {hasProducts ? (
              <a href="#contact" className="btn btn-secondary">
                Visit Our Store
              </a>
            ) : (
              <a
                href={contact.phoneHref}
                className="btn btn-secondary tabular"
                aria-label={`Call ${brand.name} at ${contact.phoneDisplay}`}
              >
                <PhoneIcon />
                Call Now
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

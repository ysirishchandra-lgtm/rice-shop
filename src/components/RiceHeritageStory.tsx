import { MOTION_EASE } from '../motion/tokens';
import { useGsapScope } from '../motion/useGsapScope';
import {
  BowlIllustration,
  GrainIllustration,
  PaddyIllustration,
  TableIllustration,
} from './HeritageIllustrations';

const STORY_STAGES = [
  {
    number: '01',
    title: 'The Paddy',
    caption:
      'Golden paddy panicles maturing in seasonal harvests, honoring the agricultural origins of Indian rice.',
    Illustration: PaddyIllustration,
  },
  {
    number: '02',
    title: 'The Grain',
    caption:
      'Individual uncooked grains with their natural slender shape, aroma, and clean ivory finish.',
    Illustration: GrainIllustration,
  },
  {
    number: '03',
    title: 'The Bowl',
    caption:
      'Selected varieties packed for household kitchens, kirana counters, and commercial culinary preparation.',
    Illustration: BowlIllustration,
  },
  {
    number: '04',
    title: 'The Table',
    caption:
      'Everyday nourishment served warm across family homes, restaurants, hotels, and community gatherings.',
    Illustration: TableIllustration,
  },
] as const;

export function RiceHeritageStory() {
  const storyRef = useGsapScope<HTMLElement>(({ gsap, root }) => {
    const railLine = root.querySelector<HTMLElement>('.heritage-rail-line');
    const dots = gsap.utils.toArray<HTMLElement>('.heritage-dot', root);
    const stages = gsap.utils.toArray<HTMLElement>('.heritage-stage', root);
    const paths = gsap.utils.toArray<SVGPathElement>('[data-stroke]', root);

    // Prepare stroke-dashoffset for clean fine-line drawing
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, {
        strokeDasharray: len,
        strokeDashoffset: len,
      });
    });

    const isDesktop = window.matchMedia('(min-width: 900px)').matches;

    const tl = gsap.timeline({
      defaults: { ease: MOTION_EASE.editorial },
      scrollTrigger: {
        trigger: root,
        start: 'top 76%',
        once: true,
      },
    });

    if (railLine) {
      tl.from(railLine, {
        ...(isDesktop ? { scaleX: 0 } : { scaleY: 0 }),
        duration: 0.9,
      });
    }

    tl.from(
      dots,
      {
        scale: 0,
        duration: 0.36,
        stagger: 0.12,
      },
      0.1
    )
      .from(
        stages,
        {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
        },
        0.15
      )
      .to(
        paths,
        {
          strokeDashoffset: 0,
          duration: 0.85,
          stagger: 0.035,
          ease: 'power2.out',
        },
        0.2
      );
  });

  return (
    <section
      id="story"
      ref={storyRef}
      data-motion="story"
      className="section section-surface"
      aria-labelledby="story-heading"
    >
      <div className="container">
        <div className="story-header">
          <div>
            <p className="eyebrow">Heritage in Motion</p>
            <h2 id="story-heading" className="section-heading story-title">
              Every Grain Tells a Story.
            </h2>
          </div>
          <p className="lead-copy story-subtitle">
            An illustrative tribute to rice heritage and everyday nourishment.
          </p>
        </div>

        <div className="heritage-timeline">
          <div className="heritage-rail" aria-hidden="true">
            <span className="heritage-rail-line" />
          </div>

          <ol className="heritage-grid">
            {STORY_STAGES.map((stage) => {
              const Illustration = stage.Illustration;
              return (
                <li key={stage.number} className="heritage-stage">
                  <div className="heritage-node">
                    <span className="heritage-dot" aria-hidden="true" />
                    <span className="heritage-step tabular">
                      {stage.number} — {stage.title}
                    </span>
                  </div>

                  <div className="heritage-illustration-wrap">
                    <Illustration className="heritage-svg" />
                  </div>

                  <h3 className="heritage-stage-title">{stage.title}</h3>
                  <p className="heritage-stage-caption">{stage.caption}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

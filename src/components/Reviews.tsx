import { businessConfig } from '../config/business';
import { MOTION_EASE } from '../motion/tokens';
import { useGsapScope } from '../motion/useGsapScope';
import { ArrowUpRightIcon } from './Icons';

export function Reviews() {
  const { reviews } = businessConfig;

  const sectionRef = useGsapScope<HTMLElement>(({ gsap, root }) => {
    const band = root.querySelector('.reviews-band');
    gsap.from(band, {
      opacity: 0,
      y: 16,
      duration: 0.7,
      ease: MOTION_EASE.editorial,
      scrollTrigger: {
        trigger: root,
        start: 'top 84%',
        once: true,
      },
    });
  });

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="section"
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="reviews-band">
          <div className="reviews-copy">
            <p className="eyebrow">Customer Feedback</p>
            <h2 id="reviews-heading" className="section-heading">
              Verified Google Business Listing
            </h2>
            <p className="lead-copy reviews-note">
              Read genuine customer experiences directly on our Google Maps profile ({reviews.listingReviewCountNote}).
            </p>
          </div>

          <div className="reviews-action">
            <a
              href={reviews.listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-arrow"
            >
              Read Reviews on Google
              <ArrowUpRightIcon size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

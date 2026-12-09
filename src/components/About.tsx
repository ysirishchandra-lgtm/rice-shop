import { businessConfig } from '../config/business';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/tokens';
import { useGsapScope } from '../motion/useGsapScope';

export function About() {
  const { about } = businessConfig;

  const sectionRef = useGsapScope<HTMLElement>(({ gsap, root }) => {
    const heading = root.querySelector('.about-heading');
    const paragraphs = gsap.utils.toArray<HTMLElement>('.about-paragraphs p', root);
    const listTitle = root.querySelector('.about-list-title');
    const items = gsap.utils.toArray<HTMLElement>('.editorial-list-item', root);

    const tl = gsap.timeline({
      defaults: { ease: MOTION_EASE.editorial },
      scrollTrigger: {
        trigger: root,
        start: 'top 80%',
        once: true,
      },
    });

    tl.from(heading, {
      y: 24,
      opacity: 0,
      duration: MOTION_DURATIONS.reveal,
    })
      .from(
        paragraphs,
        {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
        },
        '-=0.45'
      )
      .from(
        listTitle,
        {
          opacity: 0,
          x: -14,
          duration: 0.55,
        },
        '-=0.45'
      )
      .from(
        items,
        {
          x: -18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
        },
        '-=0.35'
      );
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-lead">
            <p className="eyebrow">About Us</p>
            <h2 id="about-heading" className="section-heading about-heading">
              {about.headline}
            </h2>
            <div className="about-paragraphs">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="lead-copy">
                  {paragraph}
                </p>
              ))}
            </div>

            {about.shopImageSrc && (
              <figure className="about-figure">
                <img
                  src={about.shopImageSrc}
                  alt={about.shopImageAlt}
                  loading="lazy"
                  className="about-image"
                />
              </figure>
            )}
          </div>

          <div className="about-audience">
            <h3 className="about-list-title">Who We Serve</h3>
            <ol className="editorial-list editorial-list--numbered">
              {about.audienceGroups.map((group, index) => (
                <li key={group.title} className="editorial-list-item">
                  <span className="editorial-step tabular" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div className="editorial-item-body">
                    <h4 className="editorial-item-title">{group.title}</h4>
                    <p className="editorial-item-desc">{group.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

import { businessConfig } from '../config/business';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/tokens';
import { useGsapScope } from '../motion/useGsapScope';
import { WholesalePaddyWatermark } from './HeritageIllustrations';
import { ArrowUpRightIcon, PhoneIcon } from './Icons';

export function Wholesale() {
  const { wholesale, contact } = businessConfig;

  const sectionRef = useGsapScope<HTMLElement>(({ gsap, root }) => {
    const goldTop = root.querySelector('.wholesale-gold-top');
    const watermark = root.querySelector('.wholesale-watermark');
    const intro = root.querySelector('.wholesale-intro');
    const channels = gsap.utils.toArray<HTMLElement>('.wholesale-channel-row', root);

    const tl = gsap.timeline({
      defaults: { ease: MOTION_EASE.editorial },
      scrollTrigger: {
        trigger: root,
        start: 'top 78%',
        once: true,
      },
    });

    tl.from(goldTop, { scaleX: 0, duration: 0.75 }, 0)
      .from(
        watermark,
        { opacity: 0, y: 24, duration: MOTION_DURATIONS.hero },
        0.15
      )
      .from(intro, { y: 18, opacity: 0, duration: MOTION_DURATIONS.reveal }, 0.12)
      .from(
        channels,
        { x: 24, opacity: 0, duration: 0.65, stagger: 0.14 },
        0.25
      );
  });

  return (
    <section
      id="wholesale"
      ref={sectionRef}
      className="section section-forest wholesale-section"
      aria-labelledby="wholesale-heading"
    >
      <span className="wholesale-gold-top" aria-hidden="true" />
      <WholesalePaddyWatermark className="wholesale-watermark" />

      <div className="container wholesale-container">
        <div className="wholesale-grid">
          <div className="wholesale-intro">
            <p className="eyebrow eyebrow-on-dark">Wholesale &amp; Retail</p>
            <h2 id="wholesale-heading" className="section-heading section-heading-on-dark">
              {wholesale.headline}
            </h2>
            <p className="lead-copy lead-copy-on-dark wholesale-copy">
              {wholesale.supportingText}
            </p>

            <div className="wholesale-actions">
              <a href={contact.phoneHref} className="btn btn-on-dark btn-magnetic tabular">
                <PhoneIcon />
                Call {contact.phoneDisplay}
              </a>

              {contact.whatsappNumber && (
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary-on-dark btn-arrow"
                >
                  WhatsApp Enquiry
                  <ArrowUpRightIcon size={15} />
                </a>
              )}

              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-on-dark btn-arrow"
              >
                Get Directions
                <ArrowUpRightIcon size={15} />
              </a>
            </div>
          </div>

          <div className="wholesale-channels">
            {wholesale.channels.map((channel) => (
              <div key={channel.audience} className="wholesale-channel-row">
                <h3 className="wholesale-channel-title">{channel.audience}</h3>
                <p className="wholesale-channel-desc">{channel.guidance}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

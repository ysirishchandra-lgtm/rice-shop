import { useState } from 'react';
import { businessConfig } from '../config/business';
import { MOTION_EASE } from '../motion/tokens';
import { useGsapScope } from '../motion/useGsapScope';
import { ArrowUpRightIcon, MapPinIcon } from './Icons';

export function Contact() {
  const { brand, contact } = businessConfig;
  const [copied, setCopied] = useState(false);

  const sectionRef = useGsapScope<HTMLElement>(({ gsap, root }) => {
    const rows = gsap.utils.toArray<HTMLElement>('.contact-row', root);
    const card = root.querySelector('.contact-map-frame');
    const actions = root.querySelector('.contact-actions');

    const tl = gsap.timeline({
      defaults: { ease: MOTION_EASE.editorial },
      scrollTrigger: {
        trigger: root,
        start: 'top 82%',
        once: true,
      },
    });

    tl.from(rows, { x: -16, opacity: 0, duration: 0.55, stagger: 0.1 }, 0)
      .from(actions, { y: 12, opacity: 0, duration: 0.5 }, 0.2)
      .from(card, { scale: 0.98, opacity: 0, duration: 0.7 }, 0.1);
  });

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${brand.name}, ${contact.fullAddress}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.open(contact.googleMapsUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section section-surface"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-grid">
          <div className="contact-details">
            <p className="eyebrow">Portfolio Project Note &amp; Location Reference</p>
            <h2 id="contact-heading" className="section-heading">
              {brand.name} Concept
            </h2>

            <dl className="contact-list">
              <div className="contact-row">
                <dt className="contact-label">Demonstration Status</dt>
                <dd className="contact-value">{contact.portfolioDisclaimer}</dd>
              </div>

              <div className="contact-row">
                <dt className="contact-label">Reference Address</dt>
                <dd className="contact-value">
                  <address className="contact-address">
                    {brand.wordmark}
                    <br />
                    {contact.addressLines[0]}
                    <br />
                    {contact.addressLines[1]}
                    <br />
                    {contact.addressLines[2]}
                  </address>
                </dd>
              </div>

              <div className="contact-row">
                <dt className="contact-label">Enquiries</dt>
                <dd className="contact-value">
                  Live commercial phone and WhatsApp enquiries are disabled in this personal portfolio demonstration.
                </dd>
              </div>
            </dl>

            <div className="contact-actions">
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-magnetic btn-arrow"
              >
                <MapPinIcon />
                Reference Map
                <ArrowUpRightIcon size={15} />
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyAddress}
              >
                {copied ? 'Address Copied' : 'Copy Address'}
              </button>
            </div>
          </div>

          <div className="contact-map-wrap">
            <div className="contact-map-frame">
              <div className="contact-map-card">
                <div className="contact-map-card-top">
                  <span className="contact-map-tag">Reference Location</span>
                  <span className="contact-map-rule" aria-hidden="true" />
                </div>

                <div className="contact-map-card-body">
                  <p className="contact-map-title">{brand.wordmark}</p>
                  <p className="contact-map-landmark">{contact.addressLines[0]}</p>
                  <p className="contact-map-city">
                    {contact.addressLines[1]}, {contact.addressLines[2]}
                  </p>
                </div>

                <div className="contact-map-card-actions">
                  <a
                    href={contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-magnetic"
                  >
                    <MapPinIcon />
                    Open Reference Map
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopyAddress}
                  >
                    {copied ? 'Address Copied' : 'Copy Address'}
                  </button>
                </div>
              </div>
            </div>
            <div className="contact-map-caption">
              <span>{contact.landmark}, {contact.locality}</span>
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-map-link btn-arrow"
              >
                Open Reference Map
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

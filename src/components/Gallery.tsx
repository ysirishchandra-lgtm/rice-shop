import { businessConfig } from '../config/business';
import { useReveal } from '../hooks/useReveal';

export function Gallery() {
  const { gallery } = businessConfig;
  const { ref, isVisible } = useReveal<HTMLElement>();

  if (gallery.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">Shop Gallery</p>
            <h2 id="gallery-heading" className="section-heading">
              Inside Our Chilkalguda Store
            </h2>
          </div>
          <p className="lead-copy section-header-note">
            Genuine photographs of our storefront, rice bags, and grain displays.
          </p>
        </div>

        <div className="gallery-grid">
          {gallery.map((photo) => (
            <figure key={photo.id} className="gallery-item">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="gallery-img"
              />
              <figcaption className="gallery-caption">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

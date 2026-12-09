import { businessConfig } from '../config/business';
import { useReveal } from '../hooks/useReveal';

export function RiceStory() {
  const { riceStory } = businessConfig;
  const { ref, isVisible } = useReveal<HTMLElement>();

  if (riceStory.length === 0) {
    return null;
  }

  return (
    <section
      id="rice-story"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="rice-story-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">From Paddy to Plate</p>
            <h2 id="rice-story-heading" className="section-heading">
              The Journey of Rice
            </h2>
          </div>
          <p className="lead-copy section-header-note">
            An illustrative tribute to India’s rice heritage, from harvest fields to the kitchen table.
          </p>
        </div>

        <ol className="story-grid">
          {riceStory.map((stage) => (
            <li key={stage.id} className="story-step">
              <div className="story-media">
                <img
                  src={stage.imageSrc}
                  alt={stage.imageAlt}
                  loading="lazy"
                  className="story-img"
                />
              </div>
              <span className="story-num tabular">{stage.step}</span>
              <h3 className="editorial-item-title">{stage.title}</h3>
              <p className="editorial-item-desc">{stage.caption}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

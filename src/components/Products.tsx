import { businessConfig } from '../config/business';
import { useReveal } from '../hooks/useReveal';
import { PhoneIcon } from './Icons';

export function Products() {
  const { products, contact } = businessConfig;
  const { ref, isVisible } = useReveal<HTMLElement>();

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      id="products"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="products-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">Our Products</p>
            <h2 id="products-heading" className="section-heading">
              Confirmed Rice Varieties
            </h2>
          </div>
          <p className="lead-copy section-header-note">
            Contact our store directly for current availability and pack sizes.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <article key={product.id} className="product-item">
              <div className="product-media">
                <img
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  loading="lazy"
                  className="product-img"
                />
              </div>

              <div className="product-body">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>

                {product.packSizes && product.packSizes.length > 0 && (
                  <p className="product-packs tabular">
                    Available packs: {product.packSizes.join(' · ')}
                  </p>
                )}

                <div className="product-actions">
                  {contact.commercialEnquiriesEnabled && contact.phoneHref ? (
                    <a href={contact.phoneHref} className="btn btn-secondary">
                      <PhoneIcon size={15} />
                      Enquire
                    </a>
                  ) : (
                    <a href="#contact" className="btn btn-secondary">
                      Concept Note
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { businessConfig } from '../config/business';
import { MOTION_EASE } from '../motion/tokens';
import { useGsapScope } from '../motion/useGsapScope';
import type { NavItem } from './Navbar';

interface FooterProps {
  items: NavItem[];
}

export function Footer({ items }: FooterProps) {
  const { brand, contact } = businessConfig;
  const currentYear = new Date().getFullYear();

  const footerRef = useGsapScope<HTMLElement>(({ gsap, root }) => {
    const cols = gsap.utils.toArray<HTMLElement>('.footer-brand, .footer-col', root);
    gsap.from(cols, {
      y: 14,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: MOTION_EASE.editorial,
      scrollTrigger: {
        trigger: root,
        start: 'top 90%',
        once: true,
      },
    });
  });

  return (
    <footer ref={footerRef} className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            {brand.footerLogoSrc ? (
              <div className="footer-logo-plaque">
                <img
                  src={brand.footerLogoSrc}
                  alt={brand.approvedLogoAlt}
                  className="footer-logo-img"
                />
              </div>
            ) : (
              <p className="footer-wordmark">{brand.wordmark}</p>
            )}
            <p className="footer-category">{brand.category}</p>
            <p className="footer-address">{contact.fullAddress}</p>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-links">
              {items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Project Details</h2>
            <ul className="footer-links">
              <li>
                <span className="footer-link">Non-commercial portfolio demo</span>
              </li>
              <li>
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  Reference Google Listing
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Personal Portfolio Demonstration — Unofficial web design concept inspired by {brand.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}

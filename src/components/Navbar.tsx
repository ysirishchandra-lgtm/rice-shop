import { useEffect, useState } from 'react';
import { businessConfig } from '../config/business';
import { CloseIcon, MenuIcon } from './Icons';

export interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  items: NavItem[];
}

export function Navbar({ items }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand-mark" aria-label={businessConfig.brand.name}>
          {businessConfig.brand.approvedLogoSrc ? (
            <img
              src={businessConfig.brand.approvedLogoSrc}
              alt={businessConfig.brand.approvedLogoAlt}
              className="brand-logo-img"
            />
          ) : (
            <span className="brand-wordmark">{businessConfig.brand.wordmark}</span>
          )}
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul className="nav-list">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-primary nav-cta">
            Contact Us
          </a>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="nav-mobile"
          aria-label="Mobile navigation"
        >
          <div className="container nav-mobile-inner">
            <ul className="nav-mobile-list">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="nav-mobile-link"
                    onClick={handleNavClick}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav-mobile-actions">
              <a
                href="#contact"
                className="btn btn-primary"
                onClick={handleNavClick}
              >
                Contact Us
              </a>
              <a
                href={businessConfig.contact.phoneHref}
                className="btn btn-secondary tabular"
                onClick={handleNavClick}
              >
                Call {businessConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </nav>
      )}
      <span className="scroll-progress-bar" aria-hidden="true" />
    </header>
  );
}

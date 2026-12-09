import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Navbar, type NavItem } from './components/Navbar';
import { Products } from './components/Products';
import { Reviews } from './components/Reviews';
import { RiceHeritageStory } from './components/RiceHeritageStory';
import { RiceStory } from './components/RiceStory';
import { SignatureOpening } from './components/SignatureOpening';
import { Wholesale } from './components/Wholesale';
import { businessConfig } from './config/business';
import { MotionProvider } from './motion/MotionProvider';

export function App() {
  const navItems: NavItem[] = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Heritage', href: '#story' },
    ...(businessConfig.products.length > 0
      ? [{ label: 'Our Products', href: '#products' }]
      : []),
    { label: 'Wholesale', href: '#wholesale' },
    ...(businessConfig.gallery.length > 0
      ? [{ label: 'Gallery', href: '#gallery' }]
      : []),
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <MotionProvider>
      <SignatureOpening />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar items={navItems} />

      <main id="main-content">
        <Hero />
        <About />
        <RiceHeritageStory />
        <Products />
        <Wholesale />
        <RiceStory />
        <Gallery />
        <Reviews />
        <Contact />
      </main>

      <Footer items={navItems} />
    </MotionProvider>
  );
}

export default App;

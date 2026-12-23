import {Monogram, Star} from "@/components/Ornaments";

export const Nav = () => (
  <nav className="nav" data-testid="site-nav">
    <a href="#top" className="flex items-center gap-3" data-testid="nav-home-link">
      <Monogram size={36} />
      <span className="nav-brand">Fred &amp; Jamie</span>
    </a>
    <div className="flex items-center gap-6 sm:gap-8">
      <a href="#story" className="nav-link" data-testid="nav-story-link">Story</a>
      <a href="#rsvp" className="nav-link nav-cta" data-testid="nav-rsvp-link">RSVP</a>
    </div>
  </nav>
);

export const Footer = () => (
  <footer className="footer" data-testid="site-footer">
    <Monogram size={52} />
    <p className="footer-line">With love, Fred &amp; Jamie</p>
    <p className="footer-dates">
      July 10, 2027 <Star className="inline mx-2 text-[var(--ember)]" size={10} /> December 2027
    </p>
    <p className="footer-fin">— fin —</p>
  </footer>
);

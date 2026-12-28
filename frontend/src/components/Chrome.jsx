import {Fragment, useEffect, useState} from "react";
import {Menu, X} from "lucide-react";
import {Monogram, Star} from "@/components/Ornaments";
import {GUEST_EVENTS, isInvited} from "@/lib/invite";

const LINKS = [
  ["story", "Story"],
  ...(isInvited ? [["details", "Details"], ["faq", "FAQ"]] : []),
];

export const Nav = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="nav" data-testid="site-nav">
      <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)} data-testid="nav-home-link">
        <Monogram size={36} />
        <span className="nav-brand">Fred &amp; Jamie</span>
      </a>
      <div className="flex items-center gap-5 md:gap-[clamp(1rem,2.2vw,2rem)]">
        <div className="nav-links">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="nav-link" data-testid={`nav-${id}-link`}>{label}</a>
          ))}
        </div>
        {isInvited && <a href="#rsvp" className="nav-link nav-cta" onClick={() => setOpen(false)} data-testid="nav-rsvp-link">RSVP</a>}
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)} data-testid="nav-menu-button">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div id="nav-menu" className="nav-menu" data-testid="nav-menu">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="nav-link" onClick={() => setOpen(false)} data-testid={`nav-menu-${id}-link`}>{label}</a>
          ))}
        </div>
      )}
    </nav>
  );
};

export const Footer = () => (
  <footer className="footer" data-testid="site-footer">
    <Monogram size={52} />
    <p className="footer-line">With love, Fred &amp; Jamie</p>
    {isInvited && (
      <p className="footer-dates">
        {GUEST_EVENTS.map((ev, i) => (
          <Fragment key={ev.key}>
            {i > 0 && <Star className="inline mx-2 text-[var(--ember)]" size={10} />}
            {ev.label}
          </Fragment>
        ))}
      </p>
    )}
    <p className="footer-fin">— fin —</p>
  </footer>
);

import {motion} from "framer-motion";

export const Star = ({ className = "", size = 14 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill="currentColor" />
  </svg>
);

export const Petal = ({ className = "", size = 18, style }) => (
  <svg className={className} style={style} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2c4 3 6 7 4.5 11.5C15 18 12 21 12 21s-3-3-4.5-7.5C6 9 8 5 12 2z" fill="currentColor" />
    <path d="M12 2l-.6 3.2L12 6l.6-.8z" fill="#F3EBDD" opacity=".8" />
  </svg>
);

export const Monogram = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Fred and Jamie monogram">
    <circle cx="32" cy="32" r="30" fill="none" stroke="var(--royal)" strokeWidth="1.5" />
    <circle cx="32" cy="32" r="25" fill="none" stroke="var(--ember)" strokeWidth=".75" />
    <text x="21" y="40" fontFamily="Bodoni Moda, serif" fontStyle="italic" fontSize="22" fill="var(--royal)">F</text>
    <text x="34" y="40" fontFamily="Bodoni Moda, serif" fontStyle="italic" fontSize="22" fill="var(--royal)">J</text>
    <path d="M32 9c.3 2.6 2.4 4.7 5 5-2.6.3-4.7 2.4-5 5-.3-2.6-2.4-4.7-5-5 2.6-.3 4.7-2.4 5-5z" fill="var(--ember)" />
  </svg>
);

export const Chapter = ({ number, kanji, title, id, note }) => (
  <motion.header
    className="chapter"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  >
    <div className="chapter-rule">
      <span />
      <Star className="text-[var(--ember)]" size={12} />
      <span />
    </div>
    <p className="chapter-label" data-testid={`${id}-chapter-label`}>
      Chapter {number} <span className="kanji">{kanji}</span>
    </p>
    <h2 className="chapter-title" data-testid={`${id}-chapter-title`}>{title}</h2>
    {note && <p className="chapter-note" data-testid={`${id}-chapter-note`}>{note}</p>}
  </motion.header>
);

export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

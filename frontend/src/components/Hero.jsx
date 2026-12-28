import {useRef} from "react";
import {motion, useScroll, useTransform} from "framer-motion";
import {COUPLE, RSVP_BY} from "@/config";
import {Petal, Star} from "@/components/Ornaments";
import {HeroFrame} from "@/components/HeroFrame";
import {isInvited} from "@/lib/invite";

const ease = [0.22, 1, 0.36, 1];
/*const PETALS = [
  { l: "8%", d: 0, t: 18, s: 14 }, { l: "22%", d: 6, t: 22, s: 10 }, { l: "41%", d: 3, t: 20, s: 16 },
  { l: "58%", d: 9, t: 24, s: 11 }, { l: "73%", d: 1.5, t: 19, s: 13 }, { l: "88%", d: 7, t: 23, s: 9 },
];*/

const PETAL_COUNT = 100; // Number of petals
const PETALS = Array.from({ length: PETAL_COUNT }, () => ({
  s: Math.random() * 12 + 8, // Random size between 8 and 20
  l: `${Math.random() * 100}%`, // Random left position (0% to 100%)
  d: Math.random() * 2, // Random animation delay (0s to 2s)
  t: Math.random() * 5 + 2, // Random animation duration (2s to 7s)
}));


const Line = ({ children, delay, className = "" }) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <motion.span className={`block ${className}`} initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.2, delay, ease }}>
      {children}
    </motion.span>
  </span>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} id="top" className="hero" data-testid="hero-section">
      <div className="petals" aria-hidden="true">
        {PETALS.map((p, i) => (
          <Petal key={i} size={p.s} className="petal" style={{ left: p.l, animationDelay: `${p.d}s`, animationDuration: `${p.t}s` }} />
        ))}
      </div>
      <div className="hero-grid">
        <motion.div style={{ y: textY }} className="hero-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}>
            Chapter I <span className="kanji">第一章</span> · The Beginning
          </motion.p>
          <h1 className="hero-names" data-testid="hero-couple-names">
            <Line delay={0.3}>{COUPLE.first}</Line>
            <Line delay={0.45} className="amp">&amp;</Line>
            <Line delay={0.6} className="pl-[0.6em]">{COUPLE.second}</Line>
          </h1>
          <motion.div className="hero-welcome" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease }}>
            <Star className="text-[var(--ember)] shrink-0 mt-1.5" size={12} />
            <p data-testid="hero-welcome-line">Two stories, one new chapter. We would love for you to be part of it.</p>
          </motion.div>
          <motion.div className="mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}>
            {isInvited ? (
              <div className="hero-cta">
                <a href="#rsvp" className="btn-primary" data-testid="hero-rsvp-link">RSVP <span aria-hidden="true">→</span></a>
                {RSVP_BY && <p className="rsvp-by" data-testid="hero-rsvp-by">Kindly RSVP by <strong>{RSVP_BY}</strong></p>}
              </div>
            ) : (
              <p className="notice max-w-md" data-testid="invite-needed">Please open the link from your invitation to see the details and RSVP.</p>
            )}
          </motion.div>
        </motion.div>
        <HeroFrame progress={scrollYProgress} />
      </div>
    </section>
  );
};

import {Fragment} from "react";
import {Star} from "@/components/Ornaments";
import {GUEST_EVENTS} from "@/lib/invite";

const [first, second] = GUEST_EVENTS.map((ev) => ev.label);
const PHRASES = ["Fred & Jamie", first, "A new chapter", second, "Volume One"].filter(Boolean);
// Repeat a shorter list, so one row still fills a wide screen.
const WORDS = PHRASES.length < 5 ? [...PHRASES, ...PHRASES] : PHRASES;

const Row = () => (
  <div className="marquee-row" aria-hidden="true">
    {WORDS.map((w, i) => (
      <Fragment key={i}>
        <span className="marquee-word">{w}</span>
        <Star className="text-[var(--ember)]" size={14} />
      </Fragment>
    ))}
  </div>
);

export const Marquee = () => (
  <div className="marquee" data-testid="editorial-marquee">
    <div className="marquee-track">
      <Row />
      <Row />
    </div>
  </div>
);

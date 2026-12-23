import {Fragment} from "react";
import {Star} from "@/components/Ornaments";

const WORDS = ["Fred & Jamie", "July 10, 2027", "A new chapter", "December 2027", "Volume One"];

const Row = () => (
  <div className="marquee-row" aria-hidden="true">
    {WORDS.map((w) => (
      <Fragment key={w}>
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

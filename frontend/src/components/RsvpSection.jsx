import {AnimatePresence} from "framer-motion";
import {Chapter, Reveal} from "@/components/Ornaments";
import {RsvpForm} from "@/components/RsvpForm";
import {Confirmation} from "@/components/Confirmation";
import {useRsvp} from "@/hooks/useRsvp";

export const RsvpSection = () => {
  const rsvp = useRsvp();
  return (
    <section id="rsvp" className="section" data-testid="rsvp-section">
      <Chapter number="V" kanji="第五章" title="Join Us" id="rsvp" />
      <Reveal className="rsvp-card">
        <p className="rsvp-intro">Kindly let us know whether you can join us.</p>
        <AnimatePresence initial={false}>
          {rsvp.phase === "success" ? (
            <Confirmation key="done" result={rsvp.result} onEdit={rsvp.edit} />
          ) : (
            <RsvpForm key="form" {...rsvp} />
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  );
};

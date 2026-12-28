import {motion} from "framer-motion";
import {GUEST_EVENTS} from "@/lib/invite";

export const DuplicatePrompt = ({ existing, onConfirm }) => {
  const prev = GUEST_EVENTS.filter((ev) => existing?.[ev.key]).map((ev) => ev.full);
  const declined = GUEST_EVENTS.every((ev) => existing?.[ev.key] === false);
  const notAttending = GUEST_EVENTS.length > 1 ? "not attending either celebration" : "not attending";
  return (
    <motion.div className="duplicate" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} data-testid="rsvp-duplicate-prompt">
      <p className="font-medium text-[var(--royal)]">We already have an RSVP under this name.</p>
      <p className="mt-2 text-sm" data-testid="rsvp-duplicate-previous">
        Previously: {prev.length ? prev.join(" and ") : declined ? notAttending : "no answer yet"}.
      </p>
      <p className="mt-1 text-sm">Replace it with the choices above?</p>
      <button type="button" className="btn-primary mt-5" onClick={onConfirm} data-testid="rsvp-duplicate-update-button">
        Update My RSVP
      </button>
    </motion.div>
  );
};

import {motion} from "framer-motion";
import {EVENTS} from "@/config";

export const DuplicatePrompt = ({ existing, onConfirm }) => {
  const prev = EVENTS.filter((ev) => existing?.[ev.key]).map((ev) => ev.full);
  return (
    <motion.div className="duplicate" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} data-testid="rsvp-duplicate-prompt">
      <p className="font-medium text-[var(--royal)]">We already have an RSVP under this name.</p>
      <p className="mt-2 text-sm" data-testid="rsvp-duplicate-previous">
        Previously: {prev.length ? prev.join(" and ") : "not attending either celebration"}.
      </p>
      <p className="mt-1 text-sm">Replace it with the choices above?</p>
      <button type="button" className="btn-primary mt-5" onClick={onConfirm} data-testid="rsvp-duplicate-update-button">
        Update My RSVP
      </button>
    </motion.div>
  );
};

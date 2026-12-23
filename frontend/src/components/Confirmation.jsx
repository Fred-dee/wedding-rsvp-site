import {motion} from "framer-motion";
import {Star} from "@/components/Ornaments";

export const Confirmation = ({ result, onEdit }) => {
  const updated = result?.type === "updated";
  const events = result?.events ?? [];
  const status = updated ? "updated" : "confirmed";
  return (
    <motion.div className="confirm" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} data-testid="rsvp-confirmation" role="status">
      <span className="confirm-badge" data-testid="rsvp-confirmation-type">{updated ? "RSVP updated" : "New RSVP"}</span>
      <Star className="text-[var(--ember)] mx-auto my-6" size={22} />
      <h3 className="confirm-title" data-testid="rsvp-confirmation-name">Thank you, {result?.name}</h3>
      <p className="confirm-text" data-testid="rsvp-confirmation-events">
        {events.length
          ? `Your RSVP for ${events.join(" and ")} is ${status}.`
          : `We are sorry you can't make it. Your response is ${status}.`}
      </p>
      <button type="button" className="link-quiet mt-8" onClick={onEdit} data-testid="rsvp-edit-response-button">
        Change my response
      </button>
    </motion.div>
  );
};

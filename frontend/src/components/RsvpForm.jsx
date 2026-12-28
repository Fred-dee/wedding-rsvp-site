import {motion} from "framer-motion";
import {Loader2} from "lucide-react";
import {GUEST_EVENTS} from "@/lib/invite";
import {EventOption, Field, Notice} from "@/components/FormParts";
import {DuplicatePrompt} from "@/components/DuplicatePrompt";

const CONTACT_HINT = GUEST_EVENTS.some((ev) => ev.key === "december" && !ev.date)
  ? "So we can send you the December date and any changes."
  : "So we can let you know about any changes.";
const DECLINE = { key: "declined", label: "Sorry, I can't attend", note: "We will miss you" };

export const RsvpForm = ({ form, errors, lookup, phase, existing, update, submit, isUpdate }) => {
  const busy = phase === "submitting";
  const attending = GUEST_EVENTS.some((ev) => form[ev.key]);
  const onSubmit = (e) => {
    e.preventDefault();
    submit(isUpdate);
  };

  return (
    <motion.form noValidate onSubmit={onSubmit} data-testid="rsvp-form"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="firstName" label="First Name" value={form.firstName} error={errors.firstName} onChange={update} autoComplete="given-name" />
        <Field id="surname" label="Surname" value={form.surname} error={errors.surname} onChange={update} autoComplete="family-name" />
      </div>

      <div className="lookup-line" aria-live="polite" data-testid="rsvp-lookup-status">
        {lookup === "checking" && <span><Loader2 className="inline animate-spin mr-2" size={14} />Looking for your RSVP…</span>}
        {lookup === "found" && <span className="text-[var(--royal)]">Welcome back — we found your RSVP.</span>}
      </div>

      <fieldset className="mt-2">
        <legend className="field-label mb-4">Will you join us?</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {GUEST_EVENTS.map((ev) => (
            <EventOption key={ev.key} ev={ev} checked={form[ev.key]} onChange={update} />
          ))}
          <div className="sm:col-span-2">
            <EventOption ev={DECLINE} checked={form.declined} onChange={update} />
          </div>
        </div>
        {errors.events && <p className="field-error" role="alert" data-testid="rsvp-events-error">{errors.events}</p>}
      </fieldset>

      {attending && (
        <div className="mt-10" data-testid="rsvp-guest-details">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="contact" label="Phone or email" value={form.contact} onChange={update} optional maxLength={120}
              hint={CONTACT_HINT} />
            <Field id="dietary" label="Dietary needs" value={form.dietary} onChange={update} optional maxLength={500} autoComplete="off"
              hint="Allergies, vegetarian, halal…" />
          </div>
          {isUpdate && <p className="field-hint" data-testid="rsvp-keep-details-hint">Leave blank to keep what you sent before.</p>}
        </div>
      )}

      {phase === "duplicate" && <DuplicatePrompt existing={existing} onConfirm={() => submit(true)} />}
      {phase === "error" && <Notice testId="rsvp-error-message" tone="error">Something went wrong, please try again.</Notice>}
      {phase === "offline" && (
        <Notice testId="rsvp-offline-message">RSVP is not connected yet — please check back soon. Your details are still here.</Notice>
      )}

      {phase !== "duplicate" && (
        <button type="submit" className="btn-primary w-full sm:w-auto mt-10" disabled={busy} data-testid="rsvp-submit-button">
          {busy ? <><Loader2 className="animate-spin" size={16} /> Sending…</> : isUpdate ? "Update RSVP" : "Send RSVP"}
        </button>
      )}
    </motion.form>
  );
};

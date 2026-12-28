import {Check} from "lucide-react";

export const Field = ({ id, label, value, error, onChange, autoComplete, optional = false, hint, maxLength }) => (
  <div>
    <label htmlFor={id} className="field-label">{label} {optional ? "(optional)" : <span className="text-[var(--ember-ink)]">*</span>}</label>
    <input
      id={id}
      name={id}
      type="text"
      required={!optional}
      maxLength={maxLength}
      aria-describedby={hint ? `${id}-hint` : undefined}
      autoComplete={autoComplete}
      value={value}
      aria-invalid={!!error}
      onChange={(e) => onChange(id, e.target.value)}
      className={`field-input ${error ? "is-invalid" : ""}`}
      data-testid={`rsvp-${id}-input`}
    />
    {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
    {error && <p className="field-error" role="alert" data-testid={`rsvp-${id}-error`}>{error}</p>}
  </div>
);

export const EventOption = ({ ev, checked, onChange }) => (
  <label className={`event-option ${checked ? "is-checked" : ""}`} data-testid={`rsvp-event-${ev.key}`}>
    <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(ev.key, e.target.checked)} data-testid={`rsvp-${ev.key}-checkbox`} />
    <span className="event-box" aria-hidden="true">{checked && <Check size={14} strokeWidth={3} />}</span>
    <span>
      <span className="event-label">{ev.label}</span>
      <span className="event-note">{ev.note}</span>
    </span>
  </label>
);

export const Notice = ({ children, tone, testId }) => (
  <p className={`notice ${tone === "error" ? "notice-error" : ""}`} role="status" data-testid={testId}>{children}</p>
);

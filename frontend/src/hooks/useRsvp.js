import {useEffect, useState} from "react";
import {GUEST_EVENTS} from "@/lib/invite";
import {isConnected, lookupRsvp, submitRsvp} from "@/lib/rsvpApi";

const EMPTY = { firstName: "", surname: "", july10: false, december: false, declined: false, contact: "", dietary: "" };

export function useRsvp() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [lookup, setLookup] = useState("idle");
  const [phase, setPhase] = useState("form");
  const [existing, setExisting] = useState(null);
  const [result, setResult] = useState(null);
  const connected = isConnected();
  const fn = form.firstName.trim().replace(/\s+/g, " ");
  const sn = form.surname.trim().replace(/\s+/g, " ");

  useEffect(() => {
    if (!connected || !fn || !sn) {
      setLookup("idle");
      return undefined;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLookup("checking");
      try {
        const d = await lookupRsvp(fn, sn, ctrl.signal);
        if (d?.found) {
          // null means the guest was never asked about that event, which isn't declining.
          setForm((f) => ({
            ...f,
            ...Object.fromEntries(GUEST_EVENTS.map((ev) => [ev.key, d[ev.key] === true])),
            declined: GUEST_EVENTS.every((ev) => d[ev.key] === false),
          }));
          setLookup("found");
        } else setLookup("none");
      } catch (e) {
        if (e?.name !== "AbortError") setLookup("idle");
      }
    }, 700);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [fn, sn, connected]);

  const update = (field, value) => {
    const isEvent = GUEST_EVENTS.some((ev) => ev.key === field);
    setForm((f) => {
      const next = { ...f, [field]: value };
      // Declining and attending are mutually exclusive.
      if (value && field === "declined") GUEST_EVENTS.forEach((ev) => { next[ev.key] = false; });
      if (value && isEvent) next.declined = false;
      return next;
    });
    setErrors((e) => ({ ...e, [field]: undefined, events: isEvent || field === "declined" ? undefined : e.events }));
    if (phase !== "form" && phase !== "submitting") setPhase("form");
  };

  const validate = () => {
    const e = {};
    if (!fn) e.firstName = "Please enter your first name.";
    if (!sn) e.surname = "Please enter your surname.";
    if (!form.declined && !GUEST_EVENTS.some((ev) => form[ev.key])) {
      e.events = GUEST_EVENTS.length > 1
        ? "Please choose a celebration, or let us know you can't attend."
        : "Please let us know whether you can attend.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (confirmUpdate) => {
    if (!validate()) return;
    if (!connected) return setPhase("offline");
    setPhase("submitting");
    const attending = GUEST_EVENTS.some((ev) => form[ev.key]);
    try {
      const d = await submitRsvp({
        firstName: fn,
        surname: sn,
        // Only events on this guest's link; the script leaves the others untouched.
        ...Object.fromEntries(GUEST_EVENTS.map((ev) => [ev.key, form[ev.key]])),
        contact: attending ? form.contact.trim() : "",
        dietary: attending ? form.dietary.trim() : "",
        confirmUpdate,
      });
      if (d?.status === "duplicate") {
        setExisting(d?.existing ?? {});
        setPhase("duplicate");
      } else if (d?.status === "created" || d?.status === "updated") {
        const events = GUEST_EVENTS.filter((ev) => form[ev.key]).map((ev) => ev.full);
        setResult({ type: d.status, name: `${fn} ${sn}`, events });
        // Private details never stay on screen for the next guest using this device.
        setForm((f) => ({ ...f, contact: "", dietary: "" }));
        setPhase("success");
      } else setPhase("error");
    } catch {
      setPhase("error");
    }
  };

  const edit = () => {
    setPhase("form");
    setLookup("found");
  };

  return { form, errors, lookup, phase, existing, result, update, submit, edit, isUpdate: lookup === "found" };
}

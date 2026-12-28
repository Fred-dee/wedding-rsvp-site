import {useEffect, useState} from "react";
import {EVENTS} from "@/config";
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
          setForm((f) => ({ ...f, july10: !!d.july10, december: !!d.december, declined: !d.july10 && !d.december }));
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
    const isEvent = EVENTS.some((ev) => ev.key === field);
    setForm((f) => {
      const next = { ...f, [field]: value };
      // Declining and attending are mutually exclusive.
      if (value && field === "declined") EVENTS.forEach((ev) => { next[ev.key] = false; });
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
    if (!form.july10 && !form.december && !form.declined) e.events = "Please choose a celebration, or let us know you can't attend.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (confirmUpdate) => {
    if (!validate()) return;
    if (!connected) return setPhase("offline");
    setPhase("submitting");
    const attending = EVENTS.some((ev) => form[ev.key]);
    try {
      const d = await submitRsvp({
        firstName: fn,
        surname: sn,
        july10: form.july10,
        december: form.december,
        contact: attending ? form.contact.trim() : "",
        dietary: attending ? form.dietary.trim() : "",
        confirmUpdate,
      });
      if (d?.status === "duplicate") {
        setExisting(d?.existing ?? {});
        setPhase("duplicate");
      } else if (d?.status === "created" || d?.status === "updated") {
        const events = EVENTS.filter((ev) => form[ev.key]).map((ev) => ev.full);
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

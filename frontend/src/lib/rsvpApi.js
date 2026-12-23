import {RSVP_ENDPOINT} from "@/config";
import {sanitizeInput} from "@/lib/utils";

export const isConnected = () => /^https:\/\//.test(RSVP_ENDPOINT);

export async function lookupRsvp(firstName, surname, signal) {
  const sanitizedFirstName = sanitizeInput(firstName);
  const sanitizedSurname = sanitizeInput(surname);

  const qs = `firstName=${encodeURIComponent(sanitizedFirstName)}&surname=${encodeURIComponent(sanitizedSurname)}`;
  const res = await fetch(`${RSVP_ENDPOINT}?${qs}`, { signal });

  if (!res.ok) throw new Error("Lookup failed");
  return res.json();
}

export async function submitRsvp(payload) {
  const sanitizedPayload = {
    ...payload,
    firstName: sanitizeInput(payload.firstName),
    surname: sanitizeInput(payload.surname),
  };

  const res = await fetch(RSVP_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(sanitizedPayload),
  });

  if (!res.ok) throw new Error("Submit failed");
  return res.json();
}
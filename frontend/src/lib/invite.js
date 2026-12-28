import {EVENTS, INVITES} from "@/config";

const code = (new URLSearchParams(window.location.search).get("invite") ?? "").trim().toLowerCase();
const invite = INVITES.find((i) => i.code === code);

// The events this visitor's link invites them to; empty without a valid link.
// Use this instead of EVENTS for anything a guest sees.
export const GUEST_EVENTS = EVENTS.filter((ev) => invite?.events.includes(ev.key));
export const isInvited = GUEST_EVENTS.length > 0;

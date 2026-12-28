import {useEffect, useState} from "react";
import {GUEST_EVENTS} from "@/lib/invite";

const keyFromHash = () => GUEST_EVENTS.find((ev) => `#${ev.key}` === window.location.hash)?.key ?? null;

// Keeps the open event in the URL (#july10), so it can be shared and Back closes it.
export function useEventHash() {
  const [openKey, setOpenKey] = useState(keyFromHash);

  useEffect(() => {
    // Arriving on a direct link: put the page behind the pop-up at the event cards.
    if (keyFromHash()) document.getElementById("details")?.scrollIntoView({ behavior: "instant" });
    const sync = () => setOpenKey(keyFromHash());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const open = (key) => {
    window.history.pushState({ eventDetails: true }, "", `#${key}`);
    setOpenKey(key);
  };

  const close = () => {
    setOpenKey(null);
    // Only step back over an entry we added; a direct link has no page of ours behind it.
    if (window.history.state?.eventDetails) window.history.back();
    else window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  return { openKey, open, close };
}
